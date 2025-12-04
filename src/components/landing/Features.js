import React from 'react';
import { Shield, Sparkles, Target, CheckCircle, Star } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, color }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    yellow: 'from-yellow-400 to-orange-500'
  };

  return (
    <div className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl border-2 border-white/30 hover:bg-white/30 transition transform hover:scale-105">
      <div className={`bg-gradient-to-br ${colorClasses[color]} w-14 h-14 rounded-xl flex items-center justify-center mb-4 mx-auto`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-white/80">{description}</p>
    </div>
  );
};

const Features = () => {
  return (
    <div className="relative z-10">
      {/* Quick Features */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={Shield}
            title="100% Secure"
            description="Bank-level security with parental controls"
            color="blue"
          />
          <FeatureCard 
            icon={Target}
            title="Learn by Doing"
            description="Real money skills in a safe environment"
            color="green"
          />
          <FeatureCard 
            icon={Sparkles}
            title="Super Fun"
            description="Gamified savings and reward challenges"
            color="yellow"
          />
        </div>
      </div>

      {/* Main Features Section */}
      <div id="features" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">Two Worlds, One App</h2>
            <p className="text-xl text-gray-600">Perfect for both parents and kids</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Parent Side */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 rounded-3xl text-white transform hover:scale-105 transition">
              <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-4">The Vault</h3>
              <p className="text-lg mb-6 opacity-90">Complete control and peace of mind</p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span>Instant money transfers to your kid</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span>Auto-block dangerous purchases</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span>Create chores with rewards</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span>Real-time spending notifications</span>
                </li>
              </ul>
            </div>

            {/* Kid Side */}
            <div className="bg-gradient-to-br from-pink-500 to-orange-400 p-8 rounded-3xl text-white transform hover:scale-105 transition">
              <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-4">The Arcade</h3>
              <p className="text-lg mb-6 opacity-90">Making money management awesome</p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <Star className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span>Visual savings goals with progress bars</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Star className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span>Earn money completing chores</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Star className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span>Scan QR codes to pay like a pro</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Star className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span>Cool charts showing where money goes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;