import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About VortexGames - 12 Addictive Games, 6 Languages",
  description: "Learn about VortexGames, our mission, games, and team. Contact us for support or feedback.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 md:p-12 mb-8">
          <h1 className="text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            VortexGames
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            Get Pulled Into the Game
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            Welcome to VortexGames, the ultimate multilingual gaming hub featuring 12 addictive games, support for 6 languages, and an infinite universe of entertainment. Whether you're looking to challenge your mind, compete with friends, or simply have fun, VortexGames has something for everyone.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Our Mission</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            At VortexGames, we believe that gaming should be accessible to everyone, regardless of their language or location. Our mission is to provide high-quality, engaging games that challenge your skills, entertain your mind, and bring joy to players worldwide.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            We're committed to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
            <li>Creating innovative and engaging games</li>
            <li>Supporting multiple languages for a global audience</li>
            <li>Ensuring fair and competitive gameplay</li>
            <li>Maintaining a safe and respectful community</li>
            <li>Continuously improving our platform</li>
          </ul>
        </div>

        {/* Games Section */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Our Games</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            VortexGames features 12 carefully crafted games across multiple genres, each designed to provide hours of entertainment and challenge:
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 p-4 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Skill-Based Games</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                Test your abilities with our collection of skill-based games that reward strategy, timing, and quick thinking.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 p-4 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Puzzle Games</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                Challenge your problem-solving abilities with engaging puzzles that range from easy to brain-bending difficult.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 p-4 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Competitive Games</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                Compete with other players in real-time multiplayer games and climb the global leaderboards.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900 dark:to-orange-800 p-4 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Casual Games</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                Relax and enjoy casual games perfect for quick gaming sessions and long-term play.
              </p>
            </div>
          </div>

          <p className="text-gray-700 dark:text-gray-300 mt-6 text-sm">
            All games are designed to be fun, fair, and accessible to players of all skill levels. No gambling involved—just pure skill-based entertainment!
          </p>
        </div>

        {/* Features Section */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Why Choose VortexGames?</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-purple-500 text-white">
                  <span className="text-lg">🌍</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">6 Languages</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Play in English, Tamil, Hindi, Kannada, Malayalam, and Telugu for a truly localized experience.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-blue-500 text-white">
                  <span className="text-lg">🏆</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Leaderboards</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Climb the global rankings and showcase your skills to the world.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-green-500 text-white">
                  <span className="text-lg">👥</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Team Play</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Create teams, collaborate with friends, and compete in team-based challenges.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-pink-500 text-white">
                  <span className="text-lg">📱</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Responsive Design</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Play seamlessly on desktop, tablet, or mobile—your game, your way.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-yellow-500 text-white">
                  <span className="text-lg">🔒</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Secure & Safe</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Your data is protected with industry-standard security and privacy measures.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-red-500 text-white">
                  <span className="text-lg">⚡</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Fast & Free</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Lightning-fast performance with no pay-to-win mechanics—pure skill matters.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">About the Team</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            VortexGames was created by a passionate developer dedicated to building fun, engaging experiences for players worldwide. With expertise in game development, web technologies, and multilingual platforms, we've crafted a gaming hub that's accessible to everyone.
          </p>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Our team is constantly working on:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300 mb-6">
            <li>New games and features</li>
            <li>Performance improvements</li>
            <li>Community enhancements</li>
            <li>Language and localization support</li>
            <li>User experience refinements</li>
          </ul>
          <p className="text-gray-700 dark:text-gray-300">
            We're committed to building a thriving gaming community and would love to hear your feedback and suggestions.
          </p>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 dark:from-purple-700 dark:to-indigo-800 rounded-lg shadow-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Get In Touch</h2>
          
          <p className="text-white mb-6">
            Have questions, feedback, or want to report an issue? We'd love to hear from you! Reach out using the information below:
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">📧 Email Support</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                For general inquiries and support
              </p>
              <a 
                href="mailto:support@sanjeeviaandi.in" 
                className="inline-block bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition"
              >
                support@sanjeeviaandi.in
              </a>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">🔐 Privacy & Security</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                For privacy concerns and data requests
              </p>
              <a 
                href="mailto:privacy@sanjeeviaandi.in" 
                className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
              >
                privacy@sanjeeviaandi.in
              </a>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Response Time</h3>
            <p className="text-gray-700 dark:text-gray-300">
              We aim to respond to all inquiries within 10 business days. For urgent matters, please mark your email as "URGENT" in the subject line.
            </p>
          </div>
        </div>

        {/* Legal Section */}
        <div className="mt-8 bg-slate-100 dark:bg-slate-700 rounded-lg p-6 text-center">
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Learn more about how we operate and protect your data:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/en/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">
              Privacy Policy
            </a>
            <span className="text-gray-400">•</span>
            <a href="/en/terms" className="text-blue-600 dark:text-blue-400 hover:underline">
              Terms of Service
            </a>
            <span className="text-gray-400">•</span>
            <a href="https://games.sanjeeviaandi.in" className="text-blue-600 dark:text-blue-400 hover:underline">
              Visit VortexGames
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
