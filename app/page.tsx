import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Clock, MessageCircle, Users } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen relative bg-cover bg-center bg-fixed" style={{ backgroundImage: 'url(/tower-background.png)' }}>
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="relative z-20 min-h-screen flex items-center justify-center px-6 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">Level Up Support</h1>
            <p className="text-xl text-gray-300">Get help with your RPG habit-tracking adventure</p>
          </div>

          {/* Support Cards */}
          <div className="grid gap-6 mb-8">
            <Card className="bg-black/40 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <Mail className="w-6 h-6 text-blue-400" />
                  Email Support
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Get help with technical issues, account problems, or gameplay questions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-white">
                  <strong>Email:</strong> <a href="mailto:levelup.app@outlook.com" className="text-blue-400 hover:text-blue-300 underline">levelup.app@outlook.com</a>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Clock className="w-4 h-4" />
                  <span>Response time: 24-48 hours</span>
                </div>
                <div className="text-sm text-gray-400">
                  For critical bugs, please include your device model and iOS version
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/40 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <MessageCircle className="w-6 h-6 text-green-400" />
                  Feedback & Suggestions
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Share your ideas for improving Level Up
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-white">
                  <strong>Email:</strong> <a href="mailto:levelup.app@outlook.com" className="text-green-400 hover:text-green-300 underline">levelup.app@outlook.com</a>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/40 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <Users className="w-6 h-6 text-purple-400" />
                  Community Discord
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Join our community for real-time chat and support
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-white">
                  <strong>Discord:</strong> <a href="https://discord.com/invite/86wm7gfy" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 underline">Join Level Up Community</a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Info */}
          <div className="bg-black/20 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <h3 className="text-white font-semibold mb-4">App Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
              <div>
                <strong className="text-white">Version:</strong> 1.0
              </div>
              <div>
                <strong className="text-white">Compatibility:</strong> iOS 14.0+
              </div>
              <div>
                <strong className="text-white">Size:</strong> ~50MB
              </div>
              <div>
                <strong className="text-white">Languages:</strong> English
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 pt-6 border-t border-white/10">
            <p className="text-gray-400 text-sm">© 2025 Level Up - XP Your Life</p>
          </div>
        </div>
      </div>
    </main>
  )
}