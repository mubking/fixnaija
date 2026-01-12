"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Search, Menu, X, LayoutDashboard, Wrench, Shield } from "lucide-react";

const Navbar = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const userId = session?.user?.id;

  const [menuOpen, setMenuOpen] = useState(false);
  const [isProvider, setIsProvider] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [redirected, setRedirected] = useState(false); // prevent repeated redirect

  useEffect(() => {
    if (userId) fetchUserRoles();
  }, [userId]);

  const fetchUserRoles = async () => {
    try {
      const res = await fetch(`/api/user-roles?userId=${userId}`);
      const roles = await res.json();

      const provider = roles.some((r) => r.role === "provider");
      const admin = roles.some((r) => r.role === "admin");

      setIsProvider(provider);
      setIsAdmin(admin);

      // redirect user once
      // redirect user only on home page
      if (!redirected && router.pathname === "/") {
        if (admin) {
          router.push("/admin");
        } else if (provider) {
          router.push("/provider-dashboard");
        } else if (userId) {
          router.push("/dashboard");
        }
        setRedirected(true);
      }
    } catch (error) {
      console.error("Failed to fetch roles:", error);
    }
  };

  const handleSignIn = () => {
    setMenuOpen(false);
    router.push("/login");
  };

  return (
    <nav
      className="fixed top-0 w-full bg-[#FFFFFF] backdrop-blur-sm border-b border-border z-50 shadow-sm"
      style={{ borderBottom: "2px solid white" }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">
              FN
            </span>
          </div>
          <span className="font-bold text-xl text-foreground">FixNaija</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {/* Always show */}
          <Link
            href="/services"
            className="text-[#173629] hover:text-[#88C5AC] transition-colors font-medium"
          >
            Find Services
          </Link>

          {/* Hide Categories + Providers for normal users */}
          {!session?.user && (
            <>
              <Link
                href="/categories"
                className="text-[#173629] hover:text-[#88C5AC] transition-colors font-medium"
              >
                Categories
              </Link>
              <Link
                href="/providers"
                className="text-[#173629] hover:text-[#88C5AC] transition-colors font-medium"
              >
                For Providers
              </Link>
            </>
          )}

          {/* Role-based links */}
          {session?.user && (
            <Link
              href="/dashboard"
              className="text-[#173629] hover:text-[#88C5AC] transition-colors font-medium flex items-center gap-1"
            >
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </Link>
          )}

          {isProvider && (
            <Link
              href="/provider-dashboard"
              className="text-[#173629] hover:text-[#88C5AC] transition-colors font-medium flex items-center gap-1"
            >
              <Wrench className="h-4 w-4" /> Provider
            </Link>
          )}

          {isAdmin && (
            <Link
              href="/admin"
              className="text-[#173629] hover:text-[#88C5AC] transition-colors font-medium flex items-center gap-1"
            >
              <Shield className="h-4 w-4" /> Admin
            </Link>
          )}
        </div>

        {/* Right Buttons */}
        <div className="flex items-center gap-3">
          <button variant="ghost" size="icon" className="hidden md:flex">
            <Search className="h-5 w-5" />
          </button>

          {session?.user ? (
            <Link href="/dashboard">
              <Button
                className="hidden md:flex"
                style={{ border: "2px solid #DDDDDD" }}
              >
                My Account
              </Button>
            </Link>
          ) : (
            <button
              onClick={handleSignIn}
              className="hidden md:flex bg-white text-[#173629] font-semibold px-6 py-2 border border-[#F3F7F5] rounded-lg hover:bg-[#F3F7F5] transition"
            >
              Sign In
            </button>
          )}

          <Link
            href="/list-service"
            className="hidden md:flex bg-[#FA8E40] text-white font-semibold px-6 py-2 border border-[#F3F7F5] rounded-lg hover:opacity-90 transition"
          >
            List Your Service
          </Link>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-md">
          <div className="flex flex-col px-4 py-3 space-y-3">
            {/* Always show */}
            <Link
              href="/services"
              onClick={() => setMenuOpen(false)}
              className="text-[#173629] hover:text-[#88C5AC] font-medium"
            >
              Find Services
            </Link>

            {/* Hide these for normal authenticated users */}
            {!session?.user && (
              <>
                <Link
                  href="/categories"
                  onClick={() => setMenuOpen(false)}
                  className="text-[#173629] hover:text-[#88C5AC] font-medium"
                >
                  Categories
                </Link>
                <Link
                  href="/providers"
                  onClick={() => setMenuOpen(false)}
                  className="text-[#173629] hover:text-[#88C5AC] font-medium"
                >
                  For Providers
                </Link>
              </>
            )}

            {/* Role-based links */}
            {session?.user && (
              <Link
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-1 text-[#173629] hover:text-[#88C5AC] font-medium"
              >
                <LayoutDashboard className="h-4 w-4" /> Dashboard
              </Link>
            )}
            {isProvider && (
              <Link
                href="/provider-dashboard"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-1 text-[#173629] hover:text-[#88C5AC] font-medium"
              >
                <Wrench className="h-4 w-4" /> Provider
              </Link>
            )}
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-1 text-[#173629] hover:text-[#88C5AC] font-medium"
              >
                <Shield className="h-4 w-4" /> Admin
              </Link>
            )}

            <hr className="border-gray-200" />

            {session?.user ? (
              <Link
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="w-full bg-white border border-[#F3F7F5] rounded-lg cursor-pointer text-[#173629] font-semibold py-2 text-center"
                style={{ border: "2px solid #DDDDDD" }}
              >
                My Account
              </Link>
            ) : (
              <button
                onClick={handleSignIn}
                className="w-full bg-white border border-[#F3F7F5] rounded-lg text-[#173629] font-semibold py-2"
              >
                Sign In
              </button>
            )}

            <Link
              href="/list-service"
              onClick={() => setMenuOpen(false)}
              className="w-full bg-[#FA8E40] text-white rounded-lg font-semibold py-2 text-center"
            >
              List Your Service
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
