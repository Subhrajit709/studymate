"use client";

import { useState, useEffect } from "react";
import { LogOut, User, Mail, Github } from "lucide-react";

export function AuthMenu() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [displayName, setDisplayName] = useState("Student");

  // ✅ Load user info on component mount
  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    const name = localStorage.getItem("userName");
    const phone = localStorage.getItem("userPhone");

    if (email || name || phone) {
      setIsLoggedIn(true);
      setDisplayName(email || name || phone || "Student");
    }
  }, []);

  // ✅ Email Login
  const handleEmailLogin = () => {
    const email = prompt("Enter your email:");
    if (email) {
      localStorage.setItem("userEmail", email);
      localStorage.setItem("authMethod", "email");

      setDisplayName(email);
      setIsLoggedIn(true);
      setShowAuthModal(false);
    }
  };

  // ✅ GitHub Login (placeholder)
  const handleGithubLogin = () => {
    localStorage.setItem("userName", "GitHub User");
    localStorage.setItem("authMethod", "github");

    setDisplayName("GitHub User");
    setIsLoggedIn(true);
    setShowAuthModal(false);
  };

  // ✅ Google Login (placeholder)
  const handleGoogleLogin = () => {
    localStorage.setItem("userName", "Google User");
    localStorage.setItem("authMethod", "google");

    setDisplayName("Google User");
    setIsLoggedIn(true);
    setShowAuthModal(false);
  };

  // ✅ Phone Login
  const handlePhoneLogin = () => {
    const phone = prompt("Enter your phone number:");
    if (phone) {
      localStorage.setItem("userPhone", phone);
      localStorage.setItem("authMethod", "phone");

      setDisplayName(phone);
      setIsLoggedIn(true);
      setShowAuthModal(false);
    }
  };

  // ✅ Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowMenu(false);

    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    localStorage.removeItem("userPhone");
    localStorage.removeItem("authMethod");

    setDisplayName("Student");
  };

  // ✅ If Logged In → Show Menu
  if (isLoggedIn) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          <User className="w-5 h-5 text-foreground" />
        </button>

        {showMenu && (
          <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-xl z-50">
            <div className="px-4 py-3 border-b border-border">
              <p className="text-sm font-medium text-foreground">{displayName}</p>
              <p className="text-xs text-muted-foreground mt-1">Study Partner</p>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors text-left"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    );
  }

  // ✅ If Not Logged In → Show Sign In Button + Modal
  return (
    <>
      <button
        onClick={() => setShowAuthModal(true)}
        className="px-4 py-2 rounded-lg text-foreground hover:bg-muted transition-colors font-medium text-sm"
      >
        Sign In
      </button>

      {showAuthModal && (
        <>
          <div
            className="fixed inset-0 bg-black/60 z-40"
            onClick={() => setShowAuthModal(false)}
          ></div>

          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl shadow-2xl w-full max-w-md p-8">
              <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
              <p className="text-sm mb-6">Sign in to your study partner</p>

              <div className="space-y-3">
                <button onClick={handleEmailLogin} className="auth-btn">
                  <Mail className="w-5 h-5" />
                  Continue with Email
                </button>

                <button onClick={handleGithubLogin} className="auth-btn">
                  <Github className="w-5 h-5" />
                  Continue with GitHub
                </button>

                <button onClick={handleGoogleLogin} className="auth-btn">
                  <span>🌐</span>
                  Continue with Google
                </button>

                <button onClick={handlePhoneLogin} className="auth-btn">
                  📱 Continue with Phone
                </button>
              </div>

              <button
                onClick={() => setShowAuthModal(false)}
                className="w-full mt-4 px-4 py-3 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
