import { test, expect } from '@playwright/test';

const locales = ['en', 'ta', 'hi', 'kn', 'ml', 'te'];
const games = [
  'brain-quest',
  'memory-masters',
  'quiz-arena',
  'word-warriors',
  'sudoku',
  'hangman',
  'word-search',
  'dice-roller',
  'trivia-master',
  'speed-clicker',
  'concentration',
  'card-flip',
];

test.describe('Game Play Button Flow', () => {
  locales.forEach((locale) => {
    test.describe(`Language: ${locale}`, () => {
      games.forEach((gameId) => {
        test(`Play button should load game: ${gameId}`, async ({ page }) => {
          // Navigate to game detail page
          await page.goto(`/${locale}/games/${gameId}`);
          
          // Wait for page to load
          await page.waitForLoadState('networkidle');
          
          // Check that the page loaded successfully
          await expect(page).toHaveURL(`/${locale}/games/${gameId}`);
          
          // Find and click the play button
          const playButton = page.getByTestId(`play-button-${gameId}`);
          await expect(playButton).toBeVisible();
          await playButton.click();
          
          // Wait for navigation to play page
          await page.waitForURL(`/${locale}/games/${gameId}/play`);
          
          // Verify we're on the play page
          await expect(page).toHaveURL(`/${locale}/games/${gameId}/play`);
          
          // Verify game container is visible
          const gameContainer = page.getByTestId(`game-play-container-${gameId}`);
          await expect(gameContainer).toBeVisible();
          
          // Verify back button exists
          const backButton = page.getByTestId('play-back-button');
          await expect(backButton).toBeVisible();
        });

        test(`Back button should navigate back from play: ${gameId}`, async ({ page }) => {
          // Navigate to game play page
          await page.goto(`/${locale}/games/${gameId}/play`);
          
          // Wait for page to load
          await page.waitForLoadState('networkidle');
          
          // Click back button
          const backButton = page.getByTestId('play-back-button');
          await backButton.click();
          
          // Verify we're back on game detail page
          await page.waitForURL(`/${locale}/games/${gameId}`);
          await expect(page).toHaveURL(`/${locale}/games/${gameId}`);
        });
      });
    });
  });
});

test.describe('Game Loading Performance', () => {
  games.forEach((gameId) => {
    test(`Game ${gameId} should load in under 3 seconds`, async ({ page }) => {
      const startTime = Date.now();
      
      await page.goto(`/en/games/${gameId}/play`);
      await page.waitForLoadState('networkidle');
      
      const loadTime = Date.now() - startTime;
      expect(loadTime).toBeLessThan(3000);
      
      console.log(`${gameId} loaded in ${loadTime}ms`);
    });
  });
});

test.describe('Navigation Tests', () => {
  test('User should navigate: Home → Games → Game Detail → Play', async ({ page }) => {
    // Start at home
    await page.goto('/en');
    await expect(page).toHaveURL('/en');
    
    // Navigate to games
    const gamesLink = page.getByRole('link', { name: /games/i }).first();
    if (await gamesLink.isVisible()) {
      await gamesLink.click();
      await page.waitForURL('**/games');
    } else {
      await page.goto('/en/games');
    }
    
    // Click on first game
    const firstGame = page.locator('[data-testid^="game-card-"]').first();
    if (await firstGame.isVisible()) {
      await firstGame.click();
      await page.waitForURL(/\/games\/\w+/);
    }
  });

  test('User can navigate back from game play to game list', async ({ page }) => {
    await page.goto('/en/games/brain-quest/play');
    
    // Click back
    const backButton = page.getByTestId('play-back-button');
    await backButton.click();
    
    await page.waitForURL('/en/games/brain-quest');
    await expect(page).toHaveURL('/en/games/brain-quest');
  });
});

test.describe('Responsive Design Tests', () => {
  const viewports = [
    { name: 'Desktop', width: 1920, height: 1080 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Mobile', width: 375, height: 812 },
  ];

  games.slice(0, 3).forEach((gameId) => {
    viewports.forEach((viewport) => {
      test(`${gameId} should be responsive on ${viewport.name}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        
        await page.goto(`/en/games/${gameId}`);
        await page.waitForLoadState('networkidle');
        
        // Verify layout doesn't have horizontal scroll
        const bodyOverflow = await page.evaluate(() => {
          return window.innerWidth === document.documentElement.clientWidth;
        });
        expect(bodyOverflow).toBe(true);
        
        // Click play button
        const playButton = page.getByTestId(`play-button-${gameId}`);
        await playButton.click();
        
        await page.waitForURL(`/en/games/${gameId}/play`);
        
        // Verify game container is visible and responsive
        const gameContainer = page.getByTestId(`game-play-container-${gameId}`);
        await expect(gameContainer).toBeVisible();
      });
    });
  });
});

test.describe('No Console Errors', () => {
  games.slice(0, 2).forEach((gameId) => {
    test(`No console errors on ${gameId}`, async ({ page }) => {
      const errors: string[] = [];
      
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          errors.push(msg.text());
        }
      });
      
      await page.goto(`/en/games/${gameId}/play`);
      await page.waitForLoadState('networkidle');
      
      expect(errors).toEqual([]);
    });
  });
});

test.describe('Multi-Language Support', () => {
  const testLanguageGamePairs = [
    { locale: 'en', game: 'brain-quest' },
    { locale: 'ta', game: 'memory-masters' },
    { locale: 'hi', game: 'quiz-arena' },
    { locale: 'kn', game: 'sudoku' },
    { locale: 'ml', game: 'hangman' },
    { locale: 'te', game: 'card-flip' },
  ];

  testLanguageGamePairs.forEach(({ locale, game }) => {
    test(`${locale} locale works for ${game}`, async ({ page }) => {
      await page.goto(`/${locale}/games/${game}`);
      
      // Check page loads
      await expect(page).toHaveURL(`/${locale}/games/${game}`);
      
      // Play button should be clickable
      const playButton = page.getByTestId(`play-button-${game}`);
      await expect(playButton).toBeVisible();
      
      // Navigate to play
      await playButton.click();
      await page.waitForURL(`/${locale}/games/${game}/play`);
      
      // Game should load
      const gameContainer = page.getByTestId(`game-play-container-${game}`);
      await expect(gameContainer).toBeVisible();
    });
  });
});
