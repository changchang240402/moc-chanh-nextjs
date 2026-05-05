// SVG Botanical Illustrations with animations
import "../../themes/botanical.css";
import Image from "next/image";

export function FlourPile() {
  return (
    <svg
      width="80"
      height="60"
      viewBox="0 0 80 60"
      className="animate-float"
      style={{ filter: "drop-shadow(0 8px 24px rgba(45, 90, 39, 0.12))" }}
    >
      {/* Flour pile shape */}
      <ellipse cx="40" cy="40" rx="35" ry="20" fill="#E8DCC4" />
      
      {/* Texture lines */}
      <path d="M 15 35 Q 40 32 65 35" stroke="#C9BDA4" strokeWidth="1" fill="none" opacity="0.25" />
      <path d="M 12 42 Q 40 40 68 42" stroke="#C9BDA4" strokeWidth="1" fill="none" opacity="0.25" />
      <path d="M 18 48 Q 40 46 62 48" stroke="#C9BDA4" strokeWidth="1" fill="none" opacity="0.25" />
      
      {/* Kawaii face - eyes */}
      <circle cx="28" cy="32" r="2" fill="#2D5A27" opacity="0.8" />
      <circle cx="52" cy="32" r="2" fill="#2D5A27" opacity="0.8" />
      
      {/* Kawaii face - smile */}
      <path d="M 35 42 Q 40 44 45 42" stroke="#2D5A27" strokeWidth="1.5" fill="none" opacity="0.4" strokeLinecap="round" />
    </svg>
  );
}

export function AlmondsCluster() {
  return (
    <svg
      width="70"
      height="50"
      viewBox="0 0 70 50"
      className="animate-float"
      style={{ animation: "float 4.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite", filter: "drop-shadow(0 8px 24px rgba(45, 90, 39, 0.12))" }}
    >
      {/* Almonds */}
      <ellipse cx="35" cy="25" rx="12" ry="18" fill="#C8A96E" />
      <ellipse cx="20" cy="18" rx="10" ry="15" fill="#C8A96E" />
      <ellipse cx="50" cy="20" rx="11" ry="16" fill="#C8A96E" />
      <ellipse cx="35" cy="40" rx="10" ry="14" fill="#C8A96E" />
      
      {/* Texture lines */}
      <line x1="20" y1="10" x2="20" y2="30" stroke="#B8995E" strokeWidth="0.5" opacity="0.3" />
      <line x1="35" y1="8" x2="35" y2="42" stroke="#B8995E" strokeWidth="0.5" opacity="0.3" />
      <line x1="50" y1="10" x2="50" y2="35" stroke="#B8995E" strokeWidth="0.5" opacity="0.3" />
      
      {/* Kawaii face - eyes */}
      <circle cx="28" cy="20" r="2" fill="#2D5A27" opacity="0.8" />
      <circle cx="42" cy="20" r="2" fill="#2D5A27" opacity="0.8" />
      
      {/* Kawaii face - smile */}
      <path d="M 30 28 Q 35 30 40 28" stroke="#2D5A27" strokeWidth="1.5" fill="none" opacity="0.4" strokeLinecap="round" />
    </svg>
  );
}

export function GreenLeaves() {
  return (
    <svg
      width="60"
      height="40"
      viewBox="0 0 60 40"
      className="animate-float"
      style={{ animation: "float 5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite", filter: "drop-shadow(0 8px 24px rgba(45, 90, 39, 0.12))" }}
    >
      {/* Leaf cluster */}
      <ellipse cx="30" cy="20" rx="16" ry="12" fill="#87A878" />
      <ellipse cx="20" cy="12" rx="8" ry="10" fill="#87A878" />
      <ellipse cx="40" cy="12" rx="8" ry="10" fill="#87A878" />
      
      {/* Leaf vein */}
      <line x1="30" y1="8" x2="30" y2="32" stroke="#6B8F5E" strokeWidth="0.8" opacity="0.2" />
      
      {/* Kawaii face - eyes */}
      <circle cx="22" cy="15" r="1.5" fill="#FAF7F2" opacity="0.9" />
      <circle cx="38" cy="15" r="1.5" fill="#FAF7F2" opacity="0.9" />
      
      {/* Kawaii face - smile */}
      <path d="M 24 22 Q 30 24 36 22" stroke="#FAF7F2" strokeWidth="1.2" fill="none" opacity="0.8" strokeLinecap="round" />
    </svg>
  );
}

export function WheatStalks() {
  return (
    <svg
      width="50"
      height="80"
      viewBox="0 0 50 80"
      className="animate-float"
      style={{ animation: "float 5.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite", filter: "drop-shadow(0 8px 24px rgba(45, 90, 39, 0.12))" }}
    >
      {/* Stalks */}
      <line x1="16" y1="70" x2="14" y2="30" stroke="#D4AF6E" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
      <line x1="25" y1="72" x2="25" y2="20" stroke="#D4AF6E" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
      <line x1="34" y1="70" x2="36" y2="28" stroke="#D4AF6E" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
      
      {/* Grain heads */}
      <circle cx="13" cy="25" r="3" fill="#D4AF6E" />
      <circle cx="25" cy="15" r="3" fill="#D4AF6E" />
      <circle cx="37" cy="23" r="3" fill="#D4AF6E" />
      <circle cx="20" cy="35" r="2.5" fill="#D4AF6E" />
      
      {/* Face badge */}
      <ellipse cx="25" cy="50" rx="12" ry="9" fill="#D4AF6E" />
      
      {/* Kawaii face - eyes */}
      <circle cx="20" cy="47" r="1.5" fill="#2D5A27" opacity="0.8" />
      <circle cx="30" cy="47" r="1.5" fill="#2D5A27" opacity="0.8" />
      
      {/* Kawaii face - smile */}
      <path d="M 22 52 Q 25 53 28 52" stroke="#2D5A27" strokeWidth="1" fill="none" opacity="0.4" strokeLinecap="round" />
    </svg>
  );
}

export function SoilEarth() {
  return (
    <svg
      width="75"
      height="55"
      viewBox="0 0 75 55"
      className="animate-float"
      style={{ animation: "float 6s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite", filter: "drop-shadow(0 8px 24px rgba(45, 90, 39, 0.12))" }}
    >
      {/* Soil shape */}
      <ellipse cx="37.5" cy="32" rx="32" ry="18" fill="#8B7355" />
      
      {/* Soil speckles */}
      <circle cx="22" cy="25" r="1.5" fill="#6F5A43" opacity="0.25" />
      <circle cx="35" cy="30" r="2" fill="#6F5A43" opacity="0.25" />
      <circle cx="52" cy="27" r="1" fill="#6F5A43" opacity="0.25" />
      <circle cx="55" cy="38" r="2" fill="#6F5A43" opacity="0.25" />
      <circle cx="28" cy="40" r="1" fill="#6F5A43" opacity="0.25" />
      
      {/* Kawaii face - eyes */}
      <circle cx="26" cy="28" r="2" fill="#FAF7F2" opacity="0.85" />
      <circle cx="49" cy="28" r="2" fill="#FAF7F2" opacity="0.85" />
      
      {/* Kawaii face - smile */}
      <path d="M 30 36 Q 37.5 38 45 36" stroke="#FAF7F2" strokeWidth="1.5" fill="none" opacity="0.8" strokeLinecap="round" />
    </svg>
  );
}

export function LeftIllustrationSide() {
  return (
    <div className="hidden lg:flex w-1/2 bg-(--soft-pale-moss) relative overflow-hidden items-center justify-center">
      {/* Background Dot Pattern */}
      <div className="absolute inset-0 dot-pattern" style={{ position: "absolute", inset: "8px auto auto -83px", width: "640px", height: "800px" }}></div>

        {/*-- Logo --*/}
        <div className="absolute top-3 left-3 flex items-center gap-3" style={{ position: "absolute", left: "-64px", top: "-42px", width: "337px", height: "268px" }}>
        <Image src="/image/auth/logo.png" alt="Môc Chanh" width={308} height={251} priority={true} />
        </div>
      {/* Natural Scene Composition */}
      <div className="relative w-200 h-180 flex items-center justify-center">

        {/* Floating grain particles (background) */}
        <div className="absolute inset-0 pointer-events-none">
          <span className="absolute left-10 top-16 w-1.5 h-1.5 bg-[#E8DCC4]/30 rounded-full animate-float-slow"></span>
          <span className="absolute left-28 top-10 w-1 h-1 bg-[#E8DCC4]/30 rounded-full animate-float"></span>
          <span className="absolute right-16 top-24 w-1.5 h-1.5 bg-[#E8DCC4]/30 rounded-full animate-float-fast"></span>
          <span className="absolute right-24 top-10 w-1 h-1 bg-[#E8DCC4]/30 rounded-full animate-float"></span>
          <span className="absolute left-16 bottom-28 w-1 h-1 bg-[#E8DCC4]/30 rounded-full animate-float"></span>
          <span className="absolute left-44 bottom-14 w-1.5 h-1.5 bg-[#E8DCC4]/30 rounded-full animate-float-slow"></span>
          <span className="absolute right-10 bottom-24 w-1 h-1 bg-[#E8DCC4]/30 rounded-full animate-float-fast"></span>
          <span className="absolute right-36 bottom-10 w-1.5 h-1.5 bg-[#E8DCC4]/30 rounded-full animate-float"></span>
        </div>

        {/* Flour pile - auth_1 */}
        <div className="absolute left-40 top-12 animate-float">
          <Image src="/image/auth/auth_1.png" alt="Flour" width={250} height={160} quality={75}/>
        </div>

        {/* Almonds - auth_2 */}
        <div className="absolute right-30 top-2" style={{ animation: "float 4.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite" }}>
          <Image src="/image/auth/auth_2.png" alt="Almonds" width={270} height={150} quality={75} />
        </div>

        {/* Green leaves - auth_3 */}
        <div className="absolute left-2 bottom-55" style={{ animation: "float 4.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite" }}>
          <Image src="/image/auth/auth_3.png" alt="Leaves" width={260} height={140} quality={75} />
        </div>

        {/* Wheat - auth_4 */}
        <div className="absolute right-1 bottom-55" style={{ animation: "float 4.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite" }}>
          <Image src="/image/auth/auth_4.png" alt="Wheat" width={270} height={180} quality={75} />
        </div>

        {/* Soil - auth_5 */}
        <div className="absolute right-40 bottom-1" style={{ animation: "float 4.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite" }}>
          <Image src="/image/auth/auth_5.png" alt="Soil" width={275} height={155} quality={75} />
        </div>

        {/* auth6 - auth_6 */}
        <div className="absolute left-45 bottom-16" style={{ animation: "float 4.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite" }}>
          <Image src="/image/auth/auth_6.png" alt="Auth6" width={175} height={155} quality={75} />
        </div>

        <div className="absolute right-55 top-60" style={{ animation: "float 4.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite", animationDelay: "-1s" }}>
          <Image src="/image/auth/auth_7.png" alt="Element 7" width={245} height={45} quality={75} />
        </div>

        <div className="absolute left-50 top-80" style={{ animation: "float 4.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite", animationDelay: "-2s" }}>
          <Image src="/image/auth/auth_8.png" alt="Element 8" width={245} height={45} quality={75} />
        </div>

      </div>
    </div>
  );
}

export function SocialLoginButtons() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Google Login */}
      <button
        type="button"
        className="h-12 flex items-center justify-center gap-2 bg-white border border-(--input-border) rounded-xl hover:shadow-md transition-all"
      >
        <Image src="/image/icon/google.png" alt="Google" width={24} height={24} />
        <span className="text-sm font-medium text-gray-700">Google</span>
      </button>

      {/* Facebook Login */}
      <button
        type="button"
        className="h-12 flex items-center justify-center gap-2 bg-white border border-(--input-border) rounded-xl hover:shadow-md transition-all"
      >
        <Image src="/image/icon/facebook.png" alt="Facebook" width={24} height={24} />
        <span className="text-sm font-medium text-gray-700">Facebook</span>
      </button>
    </div>
  );
}

export function TrustBadges() {
  return (
    <div className="mt-8 pt-8 border-t border-(--input-border)/50">
      <div className="flex items-center justify-center gap-6 text-10 md:text-xs font-medium text-(--sage-green) uppercase tracking-widest">
        <div className="flex items-center gap-1.5">
          <span className="text-sm">🌿</span>
          <span>100% Tự nhiên</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-sm">🔒</span>
          <span>Bảo mật</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-sm">✓</span>
          <span>Chứng nhận</span>
        </div>
      </div>
    </div>
  );
}
