import { test, expect } from '@playwright/test';

test.describe('User Flow: Home to Leaderboard', () => {
  test('Complete flow: Home → Games → Game Detail → Play → Leaderboard', async ({ page }) => {
    // Start at home
    await page.goto('/en');
    await expect(page).toHaveURL('/en');
    await page.waitForLoadState('networkidle');
    
    // Verify navigation exists
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
    
    // Navigate to games page
    await page.goto('/en/games');
    await expect(page).toHaveURL('/en/games');
    
    // Select first game
    await page.goto('/en/games/brain-quest');
    await expect(page).toHaveURL('/en/games/brain-quest');
    
    // Click play button
    const playButton = page.getByTestId('play-button-brain-quest');
    await expect(playButton).toBeVisible();
    await playButton.click();
    
    // Should load game
    await page.waitForURL('/en/games/brain-quest/play');
    const gameContainer = page.getByTestId('game-play-container-brain-quest');
    await expect(gameContainer).toBeVisible();
    
    // Navigate to leaderboard
    await page.goto('/en/leaderboard');
    await expect(page).toHaveURL('/en/leaderboard');
    await page.waitForLoadState('networkidle');
    
    // Verify leaderboard content
    const leaderboardTitle = page.getByRole('heading', { level: 1 });
    await expect(leaderboardTitle).toBeVisible();
  });

  test('User can go back from play to games list', async ({ page }) => {
    await page.goto('/en/games/brain-quest/play');
    
    // Click back
    const backButton = page.getByTestId('play-back-button');
    await backButton.click();
    
    await page.waitForURL('/en/games/brain-quest');
    
    // Should see play button again
    const playButton = page.getByTestId('play-button-brain-quest');
    await expect(playButton).toBeVisible();
  });
});

test.describe('Profile Navigation', () => {
  test('User can navigate to profile page', async ({ page }) => {
    await page.goto('/en/profile');
    await expect(page).toHaveURL('/en/profile');
    await page.waitForLoadState('networkidle');
    
    // Verify profile page loads
    const profileContent = page.locator('main');
    await expect(profileContent).toBeVisible();
  });

  test('User can navigate to settings page', async ({ page }) => {
    await page.goto('/en/settings');
    await expect(page).toHaveURL('/en/settings');
    await page.waitForLoadState('networkidle');
    
    // Verify settings page loads
    const settingsContent = page.locator('main');
    await expect(settingsContent).toBeVisible();
  });
});

test.describe('All Games Accessible', () => {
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

  games.forEach((gameId) => {
    test(`${gameId} detail page loads successfully`, async ({ page }) => {
      await page.goto(`/en/games/${gameId}`);
      
      // Check for 404 or error
      const status = page.url();
      expect(status).toContain(gameId);
      
      // Verify no "not found" message
      const notFoundHeading = page.getByRole('heading', { name: /not found/i });
      await expect(notFoundHeading).not.toBeVisible();
      
      // Verify play button exists
      const playButton = page.getByTestId(`play-button-${gameId}`);
      await expect(playButton).toBeVisible();
    });

    test(`${gameId} play page loads successfully`, async ({ page }) => {
      await page.goto(`/en/games/${gameId}/play`);
      
      // Verify URL is correct
      expect(page.url()).toContain(`/games/${gameId}/play`);
      
      // Verify game container loads
      const gameContainer = page.getByTestId(`game-play-container-${gameId}`);
      await expect(gameContainer).toBeVisible();
      
      // Verify back button exists
      const backButton = page.getByTestId('play-back-button');
      await expect(backButton).toBeVisible();
    });
  });
});

test.describe('HTTP Status Codes', () => {
  const games = ['brain-quest', 'memory-masters', 'quiz-arena'];
  const locales = ['en', 'ta', 'hi'];

  games.forEach((gameId) => {
    locales.forEach((locale) => {
      test(`GET /${locale}/games/${gameId} returns 200`, async ({ page }) => {
        const response = await page.goto(`/${locale}/games/${gameId}`);
        expect(response?.status()).toBe(200);
      });

      test(`GET /${locale}/games/${gameId}/play returns 200`, async ({ page }) => {
        const response = await page.goto(`/${locale}/games/${gameId}/play`);
        expect(response?.status()).toBe(200);
      });
    });
  });
});

test.describe('Button Interactions', () => {
  test('Play button is clickable and shows hover state', async ({ page }) => {
    await page.goto('/en/games/brain-quest');
    
    const playButton = page.getByTestId('play-button-brain-quest');
    await expect(playButton).toBeVisible();
    
    // Hover over button
    await playButton.hover();
    
    // Click button
    await playButton.click();
    
    // Should navigate
    await page.waitForURL('/en/games/brain-quest/play');
  });

  test('Back button is clickable from play page', async ({ page }) => {
    await page.goto('/en/games/memory-masters/play');
    
    const backButton = page.getByTestId('play-back-button');
    await expect(backButton).toBeVisible();
    
    // Click back
    await backButton.click();
    
    // Should navigate back
    await page.waitForURL('/en/games/memory-masters');
  });
});
