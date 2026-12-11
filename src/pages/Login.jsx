import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function Login() {
  const navigate = useNavigate();
  const googleButtonRef = useRef(null);

  const [checkingSession, setCheckingSession] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Mengecek apakah admin sudah memiliki sesi login
  useEffect(() => {
    const checkAdminSession = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/admin/me`, {
          method: "GET",
          credentials: "include",
        });

        if (res.ok) {
          navigate("/", { replace: true });
          return;
        }
      } catch (error) {
        console.error("❌ Session check error:", error);
      }

      setCheckingSession(false);
    };

    checkAdminSession();
  }, [navigate]);

  // Menginisialisasi Google Identity Services
  useEffect(() => {
    if (checkingSession || !googleButtonRef.current) return;

    if (!GOOGLE_CLIENT_ID) {
      setErrorMessage("Google Client ID belum dikonfigurasi.");
      return;
    }

    let isMounted = true;

    const initializeGoogleLogin = () => {
      if (!isMounted || !window.google?.accounts?.id) return;

      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleCallback,
      });

      window.google.accounts.id.renderButton(googleButtonRef.current, {
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "signin_with",
        width: 300,
      });
    };

    // Menerima Google ID Token dan mengirimkannya ke backend
    const handleGoogleCallback = async (response) => {
      if (!response.credential) {
        setErrorMessage("Google ID Token tidak ditemukan.");
        return;
      }

      setLoading(true);
      setErrorMessage("");

      try {
        const res = await fetch(`${BASE_URL}/api/admin/google-login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            credential: response.credential,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Login Google gagal.");
        }

        alert("Login berhasil sebagai admin!");
        navigate("/", { replace: true });
      } catch (error) {
        console.error("❌ Google login error:", error);
        setErrorMessage(error.message || "Terjadi kesalahan saat login.");
      } finally {
        setLoading(false);
      }
    };

    // Google Identity Services sudah tersedia
    if (window.google?.accounts?.id) {
      initializeGoogleLogin();
    } else {
      // Menunggu script Google selesai dimuat
      const googleScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');

      if (googleScript) {
        googleScript.addEventListener("load", initializeGoogleLogin);
      } else {
        setErrorMessage("Google Identity Services tidak ditemukan.");
      }

      return () => {
        isMounted = false;
        googleScript?.removeEventListener("load", initializeGoogleLogin);
      };
    }

    return () => {
      isMounted = false;
    };
  }, [checkingSession, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-lg overflow-hidden max-w-3xl w-full">
        <div className="w-full md:w-1/2 bg-gradient-to-r from-merah-200 to-merah flex flex-col justify-center text-white p-8 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-2">
            Welcome to <span className="font-oswald">CariStudio</span>
          </h2>

          <p className="mb-4 text-sm font-semibold text-center md:text-right">Admin only.</p>
        </div>

        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Admin Login</h2>

          <p className="text-sm text-gray-500 text-center mb-6">
            Sign in menggunakan akun Google yang telah terdaftar sebagai admin.
          </p>

          {checkingSession ? (
            <p className="text-center text-gray-500">Memeriksa sesi login...</p>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div ref={googleButtonRef} className="min-h-10 flex justify-center" />

              {loading && <p className="text-sm text-gray-500">Sedang memproses login...</p>}

              {errorMessage && <p className="text-sm text-red-600 text-center">{errorMessage}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
