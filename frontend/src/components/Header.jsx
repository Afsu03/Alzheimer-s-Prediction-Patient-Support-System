import React from 'react';
import { Users, LogOut, Settings } from 'lucide-react';

const Header = ({ user, onLogout }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-900">MindCare</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="/"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Dashboard
            </a>
            <a
              href="/patients"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Patients
            </a>
            <a
              href="/assessment"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Assessment
            </a>
          </nav>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {user && (
              <>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-sm font-semibold">
                    {user.name?.charAt(0) || 'U'}
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-sm font-medium text-slate-900">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.role}</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                  <Settings className="w-5 h-5 text-slate-600" />
                </button>
                <button
                  onClick={onLogout}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <LogOut className="w-5 h-5 text-slate-600" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

import { Brain } from 'lucide-react';

export default Header;
