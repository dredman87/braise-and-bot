import React, { useState, useMemo, useEffect } from 'react';
import { initializeApp, getApps } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshotimport React, { useState, useMemo, useEffect } from 'react';
import { initializeApp, getApps } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot
} from 'firebase/firestore';

// --- SAFE FIREBASE INITIALIZATION (Works in Vercel PWA & Canvas Preview) ---
let db = null;
let isFirebaseConfigured = false;
try {
  const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : {};
  const firebaseConfig = {
    apiKey: env.VITE_FIREBASE_API_KEY || '',
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || '',
    projectId: env.VITE_FIREBASE_PROJECT_ID || '',
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: env.VITE_FIREBASE_APP_ID || ''
  };
  if (firebaseConfig.apiKey && firebaseConfig.projectId) {
    const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    db = getFirestore(app);
    isFirebaseConfigured = true;
  }
} catch (err) {
  isFirebaseConfigured = false;
}

// --- INLINED BRAISE & BOT MASCOT COMPONENT ---
function BraiseBotMascot({
  size = 120,
  animated = true,
  cropped = false,
  uid = 'main'
}) {
  const viewBox = cropped ? '64 66 192 192' : '18 32 284 275';
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={size}
      height={size}
      role="img"
      aria-label="Braise & Bot Mascot"
      className="select-none overflow-visible"
    >
      <defs>
        <linearGradient id={`potBodyGrad_${uid}`} x1="20%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#E06D44" />
          <stop offset="45%" stopColor="#C85A32" />
          <stop offset="100%" stopColor="#963B1B" />
        </linearGradient>

        <linearGradient id={`lidGrad_${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#E5774F" />
          <stop offset="55%" stopColor="#C85A32" />
          <stop offset="100%" stopColor="#9E3F1E" />
        </linearGradient>

        <linearGradient id={`brassGrad_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2D184" />
          <stop offset="50%" stopColor="#C99A45" />
          <stop offset="100%" stopColor="#8A6222" />
        </linearGradient>

        <linearGradient id={`woodGrad_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4A778" />
          <stop offset="55%" stopColor="#B6895B" />
          <stop offset="100%" stopColor="#875E38" />
        </linearGradient>

        <linearGradient id={`screenGrad_${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A201D" />
          <stop offset="100%" stopColor="#1A1311" />
        </linearGradient>

        <radialGradient id={`ledAmber_${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF2CC" />
          <stop offset="60%" stopColor="#F4A259" />
          <stop offset="100%" stopColor="#E07A2E" />
        </radialGradient>

        <radialGradient id={`cheekBlush_${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E85D3F" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#E85D3F" stopOpacity="0" />
        </radialGradient>

        <filter id={`ledGlow_${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <pattern
          id={`gingham_${uid}`}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(15)"
        >
          <rect width="10" height="10" fill="#FAF6F0" />
          <rect width="5" height="10" fill="#6F826A" fillOpacity="0.45" />
          <rect width="10" height="5" fill="#6F826A" fillOpacity="0.45" />
        </pattern>
      </defs>

      {!cropped && (
        <ellipse cx="160" cy="296" rx="78" ry="11" fill="#2C221E" opacity="0.16" />
      )}

      {/* Rising Steam Wisps */}
      <g fill="none" stroke="#C85A32" strokeWidth="4" strokeLinecap="round">
        <path
          className={animated ? 'bot-steam-1' : ''}
          d="M196 86 C 190 70, 208 60, 200 44"
          opacity="0.65"
        />
        <path
          className={animated ? 'bot-steam-2' : ''}
          d="M214 92 C 222 76, 208 64, 218 48"
          strokeWidth="3.2"
          opacity="0.45"
        />
      </g>

      <g className={animated ? 'bot-body-warm' : ''}>
        {!cropped && (
          <g>
            <rect x="122" y="254" width="12" height="14" rx="4" fill={`url(#brassGrad_${uid})`} />
            <rect x="118" y="264" width="20" height="14" rx="6" fill="#2C221E" />
            <rect x="186" y="254" width="12" height="14" rx="4" fill={`url(#brassGrad_${uid})`} />
            <rect x="182" y="264" width="20" height="14" rx="6" fill="#2C221E" />
          </g>
        )}

        {!cropped && (
          <g>
            <path d="M104 246 L124 246 L122 268 L106 268 Z" fill={`url(#brassGrad_${uid})`} />
            <rect x="101" y="266" width="26" height="22" rx="9" fill="#2C221E" />
            <circle cx="114" cy="277" r="4" fill="#6E615A" />

            <path d="M196 246 L216 246 L214 268 L198 268 Z" fill={`url(#brassGrad_${uid})`} />
            <rect x="193" y="266" width="26" height="22" rx="9" fill="#2C221E" />
            <circle cx="206" cy="277" r="4" fill="#6E615A" />
          </g>
        )}

        {!cropped && (
          <g className={animated ? 'bot-spoon-stir' : ''}>
            <circle cx="78" cy="184" r="11" fill={`url(#brassGrad_${uid})`} />
            <path d="M74 186 Q 52 194 46 176" fill="none" stroke="#FAF6F0" strokeWidth="14" strokeLinecap="round" />
            <path d="M74 186 Q 52 194 46 176" fill="none" stroke="#D8CFC2" strokeWidth="14" strokeLinecap="round" opacity="0.35" />
            <circle cx="56" cy="188" r="6" fill={`url(#brassGrad_${uid})`} />

            <g transform="rotate(-14 44 150)">
              <rect x="41" y="118" width="7" height="92" rx="3.5" fill={`url(#woodGrad_${uid})`} />
              <ellipse cx="44.5" cy="104" rx="14" ry="22" fill={`url(#woodGrad_${uid})`} />
              <ellipse cx="44.5" cy="104" rx="9" ry="15" fill="#9E7248" opacity="0.45" />
            </g>

            <rect x="37" y="166" width="16" height="16" rx="6" fill="#FAF6F0" stroke="#C99A45" strokeWidth="2" />
            <rect x="35" y="168" width="9" height="4" rx="2" fill={`url(#brassGrad_${uid})`} />
            <rect x="35" y="173" width="10" height="4" rx="2" fill={`url(#brassGrad_${uid})`} />
            <rect x="36" y="178" width="9" height="4" rx="2" fill={`url(#brassGrad_${uid})`} />
          </g>
        )}

        {!cropped && (
          <g className={animated ? 'bot-hand-wave' : ''}>
            <circle cx="242" cy="184" r="11" fill={`url(#brassGrad_${uid})`} />
            <path d="M246 184 Q 268 176 274 152" fill="none" stroke="#FAF6F0" strokeWidth="14" strokeLinecap="round" />
            <circle cx="274" cy="152" r="7" fill={`url(#brassGrad_${uid})`} />
            <g transform="translate(274, 140) rotate(16)">
              <rect x="-8" y="-8" width="16" height="15" rx="6" fill="#FAF6F0" stroke="#C99A45" strokeWidth="1.8" />
              <rect x="-8" y="-17" width="3.5" height="10" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="-3" y="-19" width="3.5" height="12" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="2" y="-18" width="3.5" height="11" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="6.5" y="-15" width="3.5" height="9" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="-13" y="-6" width="7" height="3.5" rx="1.7" fill={`url(#brassGrad_${uid})`} transform="rotate(-25 -10 -4)" />
            </g>
          </g>
        )}

        {/* Pot Side Handles */}
        <path d="M84 126 C 58 124, 58 144, 82 146" fill="none" stroke="#B84B25" strokeWidth="9" strokeLinecap="round" />
        <path d="M84 125 C 61 123, 61 141, 82 143" fill="none" stroke="#E06D44" strokeWidth="4" strokeLinecap="round" />

        <path d="M236 126 C 262 124, 262 144, 238 146" fill="none" stroke="#B84B25" strokeWidth="9" strokeLinecap="round" />
        <path d="M236 125 C 259 123, 259 141, 238 143" fill="none" stroke="#E06D44" strokeWidth="4" strokeLinecap="round" />

        {/* Main Dutch Oven Pot Body */}
        <path
          d="M80 118 L240 118 L242 188 C242 234, 212 256, 160 256 C108 256, 78 234, 78 188 Z"
          fill={`url(#potBodyGrad_${uid})`}
        />

        {/* Ceramic Enamel Rim & Highlight */}
        <rect x="76" y="112" width="168" height="10" rx="5" fill="#FAF6F0" stroke="#D6C9B8" strokeWidth="1.5" />
        <path d="M94 132 L94 192 C94 214, 102 228, 114 236" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.22" />

        {/* Simmering Dutch Oven Lid */}
        <g className={animated ? 'bot-lid-simmer' : ''} transform={!animated ? 'rotate(-8 112 108)' : undefined}>
          <path d="M74 106 C 74 84, 246 84, 246 106 Z" fill={`url(#lidGrad_${uid})`} />
          <ellipse cx="160" cy="92" rx="64" ry="7" fill="none" stroke="#9E3F1E" strokeWidth="2" opacity="0.5" />
          <ellipse cx="160" cy="88" rx="40" ry="5" fill="none" stroke="#F08A65" strokeWidth="2" opacity="0.6" />
          <rect x="70" y="103" width="180" height="7" rx="3.5" fill="#B84B25" />
          <rect x="152" y="74" width="16" height="11" rx="3" fill={`url(#brassGrad_${uid})`} />
          <ellipse cx="160" cy="72" rx="18" ry="6" fill={`url(#brassGrad_${uid})`} />
          <ellipse cx="160" cy="70.5" rx="13" ry="3" fill="#FFF0C2" opacity="0.55" />
        </g>

        {/* Digital Visor / Face Screen */}
        <rect x="104" y="130" width="112" height="72" rx="18" fill="#4A352D" />
        <rect x="108" y="134" width="104" height="64" rx="15" fill={`url(#screenGrad_${uid})`} />

        {/* Glowing Amber Facial Expression */}
        <g filter={`url(#ledGlow_${uid})`} className={animated ? 'bot-face-glow' : ''}>
          <ellipse cx="125" cy="177" rx="10" ry="6" fill={`url(#cheekBlush_${uid})`} />
          <ellipse cx="195" cy="177" rx="10" ry="6" fill={`url(#cheekBlush_${uid})`} />

          <path d="M126 147 Q 135 142 144 146" fill="none" stroke={`url(#ledAmber_${uid})`} strokeWidth="3" strokeLinecap="round" />
          <path d="M176 146 Q 185 142 194 147" fill="none" stroke={`url(#ledAmber_${uid})`} strokeWidth="3" strokeLinecap="round" />

          <path d="M124 166 C 124 152, 146 152, 146 166 Z" fill={`url(#ledAmber_${uid})`} />
          <path d="M174 166 C 174 152, 196 152, 196 166 Z" fill={`url(#ledAmber_${uid})`} />

          <path d="M150 176 Q 160 187 170 176" fill="none" stroke={`url(#ledAmber_${uid})`} strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Sage Gingham Neckerchief & Knot */}
        <g>
          <path d="M80 196 Q 160 226 240 196 L 238 209 Q 160 239 82 209 Z" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.2" />
          <path d="M154 218 L 136 238 L 149 242 L 160 223 Z" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M166 218 L 184 238 L 171 242 L 160 223 Z" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="151" y="211" width="18" height="14" rx="5" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.4" />
        </g>
      </g>
    </svg>
  );
}

// --- CUSTOM WARM KITCHEN NAVIGATION & SEARCH ICONS ---
function CookbookNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 5.5C4 4.67 4.67 4 5.5 4H10.5C11.33 4 12 4.67 12 5.5V19.5C12 18.67 11.33 18 10.5 18H5.5C4.67 18 4 18.67 4 19.5V5.5Z"
        fill={active ? '#C85A32' : '#F3ECE1'}
        stroke={active ? '#A84622' : '#6E615A'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M20 5.5C20 4.67 19.33 4 18.5 4H13.5C12.67 4 12 4.67 12 5.5V19.5C12 18.67 12.67 18 13.5 18H18.5C19.33 18 20 18.67 20 19.5V5.5Z"
        fill={active ? '#E06D44' : '#FAF6F0'}
        stroke={active ? '#A84622' : '#6E615A'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M15 4V9.5L16.5 8.3L18 9.5V4" fill="#C99A45" />
    </svg>
  );
}

function EventsNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="5"
        width="17"
        height="15.5"
        rx="3"
        fill={active ? '#FAF6F0' : '#F3ECE1'}
        stroke={active ? '#C85A32' : '#6E615A'}
        strokeWidth="1.6"
      />
      <path
        d="M3.5 8C3.5 6.34 4.84 5 6.5 5H17.5C19.16 5 20.5 6.34 20.5 8V9.5H3.5V8Z"
        fill={active ? '#C85A32' : '#8C7D74'}
      />
      <path d="M8 3.2V6.2M16 3.2V6.2" stroke="#C99A45" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="8.5" cy="13" r="1.2" fill={active ? '#4A5D4E' : '#6E615A'} />
      <circle cx="12" cy="13" r="1.2" fill={active ? '#C85A32' : '#6E615A'} />
      <circle cx="15.5" cy="13" r="1.2" fill={active ? '#4A5D4E' : '#6E615A'} />
      <circle cx="8.5" cy="16.5" r="1.2" fill={active ? '#C99A45' : '#6E615A'} />
      <circle cx="12" cy="16.5" r="1.2" fill={active ? '#4A5D4E' : '#6E615A'} />
    </svg>
  );
}

function CommunityNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 15.5C5 11.36 8.13 8 12 8C15.87 8 19 11.36 19 15.5H5Z"
        fill={active ? '#E06D44' : '#F3ECE1'}
        stroke={active ? '#C85A32' : '#6E615A'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="6.2" r="1.5" fill="#C99A45" />
      <path
        d="M3 16.5H21"
        stroke={active ? '#2C221E' : '#6E615A'}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6.5 18.8H17.5"
        stroke={active ? '#4A5D4E' : '#8C7D74'}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AddAiNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5.5 11.5H18.5V16.2C18.5 18.3 16.8 20 14.7 20H9.3C7.2 20 5.5 18.3 5.5 16.2V11.5Z"
        fill={active ? '#C85A32' : '#F3ECE1'}
        stroke={active ? '#A84622' : '#6E615A'}
        strokeWidth="1.6"
      />
      <path
        d="M3.8 12.5H5.5M18.5 12.5H20.2"
        stroke={active ? '#A84622' : '#6E615A'}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6 9.5C6 8.4 8.7 7.5 12 7.5C15.3 7.5 18 8.4 18 9.5H6Z"
        fill={active ? '#E06D44' : '#D4C8B8'}
        stroke={active ? '#A84622' : '#6E615A'}
        strokeWidth="1.4"
      />
      <path
        d="M17.5 2.5L18.2 4.3L20 5L18.2 5.7L17.5 7.5L16.8 5.7L15 5L16.8 4.3L17.5 2.5Z"
        fill="#F4A259"
        stroke="#C99A45"
        strokeWidth="0.7"
      />
    </svg>
  );
}

function ProfileNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8.5 4.5C9.5 6.2 10.7 7 12 7C13.3 7 14.5 6.2 15.5 4.5L17.5 9.5V19C17.5 19.83 16.83 20.5 16 20.5H8C7.17 20.5 6.5 19.83 6.5 19V9.5L8.5 4.5Z"
        fill={active ? '#4A5D4E' : '#E8EDE9'}
        stroke={active ? '#2C221E' : '#6E615A'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M4.2 10.5H6.5M17.5 10.5H19.8"
        stroke={active ? '#C85A32' : '#6E615A'}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M9 13.5H15V16.5C15 17.33 14.33 18 13.5 18H10.5C9.67 18 9 17.33 9 16.5V13.5Z"
        fill={active ? '#FAF6F0' : '#F3ECE1'}
        stroke={active ? '#C99A45' : '#6E615A'}
        strokeWidth="1.3"
      />
    </svg>
  );
}

function SearchKitchenIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="10.5"
        cy="10.5"
        r="6.5"
        fill="#FAF6F0"
        stroke="#C85A32"
        strokeWidth="2"
      />
      <circle
        cx="10.5"
        cy="10.5"
        r="4.5"
        stroke="#C99A45"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M15.4 15.4L20.2 20.2"
        stroke="#875E38"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GuardrailShieldIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.8L4.8 5.9V11.6C4.8 16.5 7.9 20.8 12 22.2C16.1 20.8 19.2 16.5 19.2 11.6V5.9L12 2.8Z"
        fill="#FAF6F0"
        stroke="#4A5D4E"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 5.2L6.8 7.5V11.6C6.8 15.2 9 18.4 12 19.6C15 18.4 17.2 15.2 17.2 11.6V7.5L12 5.2Z"
        fill="#E06D44"
        fillOpacity="0.2"
      />
      <path
        d="M9.2 12.1L11.2 14.1L15 10.2"
        stroke="#C85A32"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="4.2" r="1.1" fill="#C99A45" />
    </svg>
  );
}

function TrashCanIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 7H19.5"
        stroke="#C85A32"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M9.5 7V5.2C9.5 4.54 10.04 4 10.7 4H13.3C13.96 4 14.5 4.54 14.5 5.2V7"
        stroke="#875E38"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6.8 7L7.6 18.6C7.68 19.67 8.57 20.5 9.64 20.5H14.36C15.43 20.5 16.32 19.67 16.4 18.6L17.2 7H6.8Z"
        fill="#FAF6F0"
        stroke="#C85A32"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M10.3 10.5V16.8M13.7 10.5V16.8"
        stroke="#C99A45"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SharedClocheIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 15.5C5 11.36 8.13 8 12 8C15.87 8 19 11.36 19 15.5H5Z"
        fill="#E06D44"
        stroke="#4A5D4E"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="6.2" r="1.5" fill="#C99A45" />
      <path
        d="M3 16.5H21"
        stroke="#4A5D4E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PrivateLockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7.5 10.5V7.5C7.5 5.01 9.51 3 12 3C14.49 3 16.5 5.01 16.5 7.5V10.5"
        stroke="#6E615A"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <rect
        x="5"
        y="10.5"
        width="14"
        height="10.5"
        rx="3"
        fill="#FAF6F0"
        stroke="#6E615A"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="15.2" r="1.4" fill="#C99A45" />
      <path d="M12 16.4V18.2" stroke="#C99A45" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// --- HELPER TO LOAD MAMMOTH .DOCX PARSER IN BOTH VITE & CANVAS ---
async function extractDocxArrayBuffer(arrayBuffer) {
  if (typeof window !== 'undefined' && window.mammoth) {
    const res = await window.mammoth.extractRawText({ arrayBuffer });
    return res.value || '';
  }
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/mammoth/mammoth.browser.min.js';
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
  if (window.mammoth) {
    const res = await window.mammoth.extractRawText({ arrayBuffer });
    return res.value || '';
  }
  return '';
}

// --- LOCAL STORAGE CACHE KEYS (Instant Offline Support + Fallback) ---
const STORAGE_KEYS = {
  USERS: 'braise_bot_users_pwa_v1',
  RECIPES: 'braise_bot_recipes_pwa_v1',
  EVENTS: 'braise_bot_events_pwa_v1',
  SAVED_MAP: 'braise_bot_saved_pwa_v1',
  ACTIVE_USER: 'braise_bot_active_user_pwa_v1',
  UNIT_SYS: 'braise_bot_unit_pwa_v1'
};

const STARTER_RECIPES = [
  {
    id: 'rec_pit_beef',
    title: 'Smoked Eye of Round Pit Beef',
    category: 'Mains',
    tags: ['BBQ', 'Smoker', 'Baltimore', 'Meal Prep'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 20,
    cookTime: 90,
    baseServings: 6,
    advancePrepHint: 'Season the roast and whisk Tiger Sauce up to 24 hours in advance; chill uncovered on a wire rack in the fridge.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    notes: 'Smoke over indirect heat at 250°F until 125°F internal, then sear hard over direct coals to 132°F medium-rare. Slice paper-thin against the grain.',
    ingredients: [
      { name: 'Eye of round beef roast', usQty: 3, usUnit: 'lbs', grams: 1360 },
      { name: 'Kosher salt', usQty: 1.5, usUnit: 'tbsp', grams: 24 },
      { name: 'Coarse black pepper', usQty: 1, usUnit: 'tbsp', grams: 9 },
      { name: 'Garlic powder', usQty: 2, usUnit: 'tsp', grams: 6 },
      { name: 'Smoked paprika', usQty: 2, usUnit: 'tsp', grams: 5 },
      { name: 'Prepared horseradish (for tiger sauce)', usQty: 0.5, usUnit: 'cup', grams: 120 },
      { name: 'Mayonnaise', usQty: 0.5, usUnit: 'cup', grams: 110 }
    ],
    steps: [
      'Pat the eye of round roast completely dry with paper towels and trim any thick silver skin.',
      'Mix kosher salt, coarse black pepper, garlic powder, and smoked paprika. Coat the roast evenly on all sides.',
      'Set up two-zone indirect heat at 250°F. Smoke the roast until internal temperature reaches 125°F (about 75–90 minutes).',
      'Whisk horseradish and mayonnaise together in a small bowl for the Tiger Sauce; chill until serving.',
      'Move the roast directly over hot coals and sear 60–90 seconds per side until a dark crust forms and internal temp hits 132°F.',
      'Rest tented under foil for 15 minutes, then slice paper-thin across the grain.'
    ]
  },
  {
    id: 'rec_dirty_rice',
    title: 'Cajun Dirty Rice (No-Pork Edition)',
    category: 'Sides',
    tags: ['Cajun', 'Creole', 'One-Pot', 'Meal Prep'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 15,
    cookTime: 35,
    baseServings: 8,
    advancePrepHint: 'Dice the Cajun Holy Trinity (onion, bell pepper, celery) and mince garlic the day before; store in an airtight container.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    notes: 'Uses seasoned ground beef with the Cajun Holy Trinity for deep savory richness without pork.',
    ingredients: [
      { name: 'Long-grain white rice, rinsed', usQty: 2, usUnit: 'cups', grams: 370 },
      { name: 'Lean ground beef (85/15)', usQty: 1, usUnit: 'lb', grams: 454 },
      { name: 'Yellow onion, finely diced', usQty: 1, usUnit: 'cup', grams: 160 },
      { name: 'Green bell pepper, finely diced', usQty: 0.75, usUnit: 'cup', grams: 110 },
      { name: 'Celery stalks, finely diced', usQty: 0.5, usUnit: 'cup', grams: 60 },
      { name: 'Garlic cloves, minced', usQty: 4, usUnit: 'cloves', grams: 12 },
      { name: 'Low-sodium chicken broth', usQty: 3.5, usUnit: 'cups', grams: 840 },
      { name: 'Cajun seasoning', usQty: 1.5, usUnit: 'tbsp', grams: 14 }
    ],
    steps: [
      'Brown the ground beef in a heavy Dutch oven over medium-high heat, breaking it into fine crumbles.',
      'Add diced onion, green bell pepper, and celery directly into the rendered drippings. Sauté for 6–8 minutes until softened.',
      'Stir in minced garlic and Cajun seasoning; cook 1 minute until fragrant.',
      'Add rinsed white rice and toast in the pan for 2 minutes, stirring constantly.',
      'Pour in chicken broth, bring to a boil, then cover tightly and simmer on low for 20 minutes.',
      'Remove from heat, let steam covered for 5 minutes, and fluff with a fork.'
    ]
  },
  {
    id: 'rec_fried_chicken',
    title: 'Buttermilk Crispy Fried Chicken',
    category: 'Mains',
    tags: ['Southern', 'Comfort Food', 'Sunday Dinner'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 25,
    cookTime: 30,
    baseServings: 6,
    advancePrepHint: 'Brine chicken pieces in seasoned buttermilk for 12–24 hours in the refrigerator for maximum juiciness.',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80',
    notes: 'Double-dredged in seasoned flour for craggy, extra-crunchy golden crust that stays crisp while resting on a wire rack.',
    ingredients: [
      { name: 'Bone-in chicken thighs and drumsticks', usQty: 3, usUnit: 'lbs', grams: 1360 },
      { name: 'Whole buttermilk', usQty: 2, usUnit: 'cups', grams: 480 },
      { name: 'All-purpose flour', usQty: 2.5, usUnit: 'cups', grams: 315 },
      { name: 'Cornstarch', usQty: 0.5, usUnit: 'cup', grams: 65 },
      { name: 'Kosher salt', usQty: 1, usUnit: 'tbsp', grams: 16 },
      { name: 'Smoked paprika', usQty: 2, usUnit: 'tsp', grams: 5 },
      { name: 'Garlic powder', usQty: 2, usUnit: 'tsp', grams: 6 },
      { name: 'Neutral frying oil (peanut or canola)', usQty: 4, usUnit: 'cups', grams: 880 }
    ],
    steps: [
      'Whisk buttermilk with half the salt and paprika; submerge chicken and refrigerate at least 4 hours or overnight.',
      'Whisk flour, cornstarch, remaining salt, paprika, and garlic powder in a shallow dish; drizzle in 2 tbsp buttermilk for flaky bits.',
      'Heat oil in a heavy Dutch oven to 350°F. Dredge chicken pieces firmly in the flour mixture.',
      'Fry in batches for 12–15 minutes per batch, turning halfway, until deep golden brown and 175°F internal.',
      'Drain on a wire cooling rack (never paper towels) to keep crust crisp.'
    ]
  },
  {
    id: 'rec_green_beans',
    title: 'Blistered Garlic & Lemon Green Beans',
    category: 'Sides',
    tags: ['Weeknight', 'Quick', 'Healthy'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 10,
    cookTime: 12,
    baseServings: 6,
    advancePrepHint: 'Trim stem ends off green beans and slice shallots/garlic up to 1 day ahead; store chilled in a damp towel.',
    image: 'https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=800&q=80',
    notes: 'Fast high-heat skillet blister keeps green beans bright emerald and crisp-tender.',
    ingredients: [
      { name: 'Fresh green beans, trimmed', usQty: 1.5, usUnit: 'lbs', grams: 680 },
      { name: 'Olive oil', usQty: 2, usUnit: 'tbsp', grams: 28 },
      { name: 'Garlic cloves, thinly sliced', usQty: 4, usUnit: 'cloves', grams: 12 },
      { name: 'Kosher salt', usQty: 1, usUnit: 'tsp', grams: 6 },
      { name: 'Fresh lemon juice', usQty: 1.5, usUnit: 'tbsp', grams: 22 },
      { name: 'Unsalted butter', usQty: 1, usUnit: 'tbsp', grams: 14 }
    ],
    steps: [
      'Heat olive oil in a large skillet over high heat until shimmering.',
      'Add trimmed green beans and kosher salt; cook undisturbed 2 minutes to blister, then toss for 5–6 minutes.',
      'Reduce heat to medium, add sliced garlic and butter, and toss 1 minute until fragrant.',
      'Finish off-heat with fresh lemon juice and serve immediately.'
    ]
  },
  {
    id: 'rec_cheddar_biscuits',
    title: 'Sharp Cheddar & Chive Drop Biscuits',
    category: 'Baking',
    tags: ['Southern', 'Quick', 'Comfort Food'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 10,
    cookTime: 14,
    baseServings: 12,
    advancePrepHint: 'Whisk dry ingredients and grate sharp cheddar the day before; keep cheese chilled and fold in cold butter right before baking.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    notes: 'No rolling or cutting required—scoop directly onto parchment for craggy, golden edges.',
    ingredients: [
      { name: 'All-purpose flour', usQty: 2, usUnit: 'cups', grams: 250 },
      { name: 'Baking powder', usQty: 1, usUnit: 'tbsp', grams: 12 },
      { name: 'Cold unsalted butter, cubed', usQty: 0.5, usUnit: 'cup', grams: 113 },
      { name: 'Sharp cheddar cheese, shredded', usQty: 1.5, usUnit: 'cups', grams: 170 },
      { name: 'Fresh chives, finely snipped', usQty: 0.25, usUnit: 'cup', grams: 12 },
      { name: 'Cold whole buttermilk', usQty: 1, usUnit: 'cup', grams: 240 },
      { name: 'Kosher salt', usQty: 0.75, usUnit: 'tsp', grams: 4 }
    ],
    steps: [
      'Preheat oven to 425°F and line a baking sheet with parchment paper.',
      'Whisk flour, baking powder, and kosher salt in a large bowl. Cut in cold cubed butter until pea-sized crumbs remain.',
      'Fold in shredded sharp cheddar and fresh chives.',
      'Pour in cold buttermilk and stir gently just until a shaggy dough forms—do not overmix.',
      'Drop 12 mounds onto the parchment-lined sheet and bake 12–14 minutes until deeply golden on top.'
    ]
  },
  {
    id: 'rec_pit_tiger_sauce',
    title: 'Baltimore Horseradish Tiger Sauce',
    category: 'Sauces & Rubs',
    tags: ['Baltimore', 'BBQ', 'Make-Ahead', 'No-Cook'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 5,
    cookTime: 0,
    baseServings: 8,
    advancePrepHint: 'Whisk together 1–2 days in advance and store chilled in a mason jar so the horseradish flavor deepens.',
    image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=80',
    notes: 'Bright, creamy, sinus-clearing condiment built for smoked pit beef, roast beef sandwiches, or crispy fries.',
    ingredients: [
      { name: 'Mayonnaise', usQty: 0.75, usUnit: 'cup', grams: 165 },
      { name: 'Sour cream or plain Greek yogurt', usQty: 0.25, usUnit: 'cup', grams: 60 },
      { name: 'Prepared white horseradish, drained', usQty: 0.5, usUnit: 'cup', grams: 120 },
      { name: 'Apple cider vinegar', usQty: 1, usUnit: 'tbsp', grams: 15 },
      { name: 'Dijon mustard', usQty: 1, usUnit: 'tsp', grams: 5 },
      { name: 'Kosher salt & cracked black pepper', usQty: 0.5, usUnit: 'tsp', grams: 3 }
    ],
    steps: [
      'Combine mayonnaise, sour cream, drained prepared horseradish, apple cider vinegar, and Dijon mustard in a mixing bowl.',
      'Season with kosher salt and freshly cracked black pepper and whisk until completely smooth.',
      'Cover and refrigerate at least 30 minutes before serving.'
    ]
  },
  {
    id: 'rec_bourbon_peach_smash',
    title: 'Smoked Honey & Peach Bourbon Smash (Batch)',
    category: 'Drinks & Cocktails',
    tags: ['Batch Cocktail', 'Party', 'Summer', 'Make-Ahead'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 10,
    cookTime: 0,
    baseServings: 6,
    advancePrepHint: 'Batch the bourbon, peach nectar, lemon juice, and honey syrup in a pitcher up to 24 hours ahead; keep chilled and pour over fresh ice with mint.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    notes: 'Scales effortlessly from 1 glass to a full backyard pitcher; swap bourbon for iced black tea for a zero-proof version.',
    ingredients: [
      { name: 'Kentucky straight bourbon whiskey', usQty: 1.5, usUnit: 'cups', grams: 355 },
      { name: 'Fresh lemon juice', usQty: 0.75, usUnit: 'cup', grams: 180 },
      { name: 'Honey simple syrup (1:1 honey & warm water)', usQty: 0.5, usUnit: 'cup', grams: 150 },
      { name: 'Ripe peach slices or peach nectar', usQty: 1, usUnit: 'cup', grams: 240 },
      { name: 'Fresh mint leaves', usQty: 0.5, usUnit: 'cup', grams: 15 },
      { name: 'Chilled club soda (to top)', usQty: 1.5, usUnit: 'cups', grams: 355 }
    ],
    steps: [
      'Gently muddle fresh mint leaves and peach slices with honey syrup in the bottom of a large pitcher.',
      'Stir in bourbon and fresh lemon juice, then chill in the refrigerator until guests arrive.',
      'Pour over rocks glasses filled with crushed ice, top each glass with a splash of chilled club soda, and garnish with a mint sprig.'
    ]
  },
  {
    id: 'rec_community_carbonara',
    title: 'Uncle Marcus’s Classic Bacon & Pea Pasta',
    category: 'Mains',
    tags: ['Italian', 'Weeknight', 'Quick'],
    authorId: 'system_community',
    authorName: 'Uncle Marcus',
    isStarter: false,
    isCommunity: true,
    prepTime: 10,
    cookTime: 20,
    baseServings: 4,
    advancePrepHint: 'Grate Parmesan cheese and dice bacon ahead of time.',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80',
    notes: 'Shared to the family community board! Great test recipe for dietary restriction alerts.',
    ingredients: [
      { name: 'Spaghetti or rigatoni', usQty: 1, usUnit: 'lb', grams: 454 },
      { name: 'Thick-cut pork bacon, diced', usQty: 6, usUnit: 'oz', grams: 170 },
      { name: 'Sweet green peas', usQty: 1, usUnit: 'cup', grams: 145 },
      { name: 'Parmesan cheese, freshly grated', usQty: 1, usUnit: 'cup', grams: 100 },
      { name: 'Large egg yolks', usQty: 3, usUnit: 'yolks', grams: 54 },
      { name: 'Black pepper', usQty: 1, usUnit: 'tsp', grams: 3 }
    ],
    steps: [
      'Boil salted water and cook pasta until al dente, reserving 1 cup of starchy pasta water.',
      'Crisp the diced pork bacon in a wide skillet over medium heat. Toss in green peas for the final 2 minutes.',
      'Whisk egg yolks, grated Parmesan, and black pepper in a bowl.',
      'Toss hot drained pasta into the skillet off-heat, then slowly stream in egg mixture and splash of pasta water until glossy.'
    ]
  }
];

const INITIAL_EVENTS = [
  {
    id: 'evt_sunday_supper',
    ownerId: 'guest',
    title: 'Sunday Family Fried Chicken Supper',
    mealDate: 'Sunday',
    mealTime: '18:00',
    guests: 8,
    recipeIds: ['rec_fried_chicken', 'rec_dirty_rice', 'rec_green_beans', 'rec_cheddar_biscuits']
  }
];

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function formatNumber(num) {
  if (num === 0) return '0';
  if (Number.isInteger(num)) return num.toString();
  const rounded = Math.round(num * 100) / 100;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  const fracMap = [
    [0.125, '⅛'], [0.25, '¼'], [0.33, '⅓'], [0.375, '⅜'],
    [0.5, '½'], [0.625, '⅝'], [0.66, '⅔'], [0.75, '¾'], [0.875, '⅞']
  ];
  for (const [val, symbol] of fracMap) {
    if (Math.abs(frac - val) < 0.04) {
      return whole > 0 ? `${whole} ${symbol}` : symbol;
    }
  }
  return rounded.toString();
}

function findRestrictedMatches(ingredients, restrictions) {
  if (!restrictions || restrictions.length === 0) return [];
  const matches = new Set();
  ingredients.forEach(ing => {
    const lowerName = ing.name.toLowerCase();
    restrictions.forEach(res => {
      const cleanRes = res.trim().toLowerCase();
      if (cleanRes && lowerName.includes(cleanRes)) {
        matches.add(res);
      }
    });
  });
  return Array.from(matches);
}

function formatClockMinutes(totalMinutes) {
  let mins = ((totalMinutes % 1440) + 1440) % 1440;
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const ampm = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${m.toString().padStart(2, '0')} ${ampm}`;
}

function parseTimeToMinutes(timeStr) {
  const [h, m] = (timeStr || '18:00').split(':').map(Number);
  return (h || 18) * 60 + (m || 0);
}

function compressDishImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 900;
        let width = img.width;
        let height = img.height;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function buildFallbackPantryRecipe(promptText, category, restrictions) {
  const lowerPrompt = promptText.toLowerCase();
  const restrictedLower = (restrictions || []).map(r => r.toLowerCase().trim()).filter(Boolean);
  const isAllowed = (item) => !restrictedLower.some(res => item.toLowerCase().includes(res));

  const hasChickenThighs = lowerPrompt.includes('thigh');
  const hasChicken = lowerPrompt.includes('chicken') || lowerPrompt.includes('wing') || lowerPrompt.includes('breast');
  const hasBeef = lowerPrompt.includes('beef') || lowerPrompt.includes('steak') || lowerPrompt.includes('ground');
  const hasSalmon = lowerPrompt.includes('salmon') || lowerPrompt.includes('fish') || lowerPrompt.includes('shrimp');
  const hasRice = /\brice\b/.test(lowerPrompt);

  if (hasChicken && hasRice) {
    const chickenCut = hasChickenThighs ? 'Bone-in or boneless chicken thighs' : 'Chicken breast or thighs, cubed';
    const rawIngredients = [
      { name: chickenCut, usQty: 1.5, usUnit: 'lbs', grams: 680 },
      { name: 'Long-grain white or jasmine rice, rinsed', usQty: 1.5, usUnit: 'cups', grams: 280 },
      { name: 'Mixed seasonal vegetables, chopped', usQty: 2, usUnit: 'cups', grams: 300 },
      { name: 'Low-sodium chicken broth', usQty: 2.75, usUnit: 'cups', grams: 660 },
      { name: 'Olive oil or butter', usQty: 1.5, usUnit: 'tbsp', grams: 21 },
      { name: 'Garlic powder', usQty: 1.5, usUnit: 'tsp', grams: 5 },
      { name: 'Smoked paprika', usQty: 1, usUnit: 'tsp', grams: 3 },
      { name: 'Kosher salt & black pepper', usQty: 1.5, usUnit: 'tsp', grams: 8 }
    ].filter(ing => isAllowed(ing.name));

    return {
      title: `One-Pot Garlic Herb ${hasChickenThighs ? 'Chicken Thighs' : 'Chicken'} & Rice`,
      category: category || 'Mains',
      tags: ['One-Pot', 'Meal Prep', 'Weeknight'],
      prepTime: 10,
      cookTime: 30,
      baseServings: 4,
      advancePrepHint: 'Season the chicken with garlic powder, smoked paprika, salt, and pepper up to 24 hours ahead.',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80',
      notes: 'Golden-seared chicken simmered in savory broth with fluffy aromatic rice and tender vegetables in a single pot.',
      ingredients: rawIngredients,
      steps: [
        `Pat ${chickenCut.toLowerCase()} dry and season generously with kosher salt, black pepper, garlic powder, and smoked paprika.`,
        'Sear chicken in olive oil over medium-high heat for 5–6 minutes until golden brown; transfer to a plate.',
        'Toast rinsed rice in the pan drippings for 1 minute, then stir in chicken broth and bring to a boil.',
        'Nestle chicken on top, cover tightly, and simmer on low for 15 minutes, then scatter vegetables over top and steam 6–8 more minutes.'
      ]
    };
  }

  if (hasSalmon) {
    return {
      title: 'Miso-Ginger Glazed Salmon & Roasted Greens',
      category: category || 'Mains',
      tags: ['Japanese', 'Healthy', 'Quick', 'Weeknight'],
      prepTime: 10,
      cookTime: 16,
      baseServings: 4,
      advancePrepHint: 'Whisk the miso-ginger glaze up to 2 days in advance and keep chilled.',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
      notes: 'Caramelized sweet-savory miso salmon roasted alongside crisp-tender greens on a single sheet pan in under 20 minutes.',
      ingredients: [
        { name: 'Center-cut salmon fillets, skin-on', usQty: 1.5, usUnit: 'lbs', grams: 680 },
        { name: 'White miso paste or Dijon mustard', usQty: 2, usUnit: 'tbsp', grams: 36 },
        { name: 'Low-sodium tamari or soy sauce', usQty: 1.5, usUnit: 'tbsp', grams: 22 },
        { name: 'Pure maple syrup or honey', usQty: 1, usUnit: 'tbsp', grams: 20 },
        { name: 'Fresh ginger or garlic, grated', usQty: 1, usUnit: 'tbsp', grams: 8 },
        { name: 'Fresh asparagus or broccoli spears', usQty: 1, usUnit: 'lb', grams: 454 }
      ].filter(ing => isAllowed(ing.name)),
      steps: [
        'Preheat oven to 425°F and line a sheet pan with parchment.',
        'Whisk miso paste, tamari, maple syrup, and grated ginger until smooth.',
        'Brush salmon generously with glaze and roast alongside vegetables for 12–14 minutes until flaky.'
      ]
    };
  }

  const cleanedList = promptText
    .replace(/i have|what can i make|with|using|please|make me|recipe for|some|and|leftover|available|ingredients/gi, ',')
    .split(/[,;\n]+/)
    .map(s => s.trim())
    .filter(s => s.length > 1 && s.length < 40 && isAllowed(s));

  const pantryIngredients = cleanedList.slice(0, 6).map(item => ({
    name: item.charAt(0).toUpperCase() + item.slice(1),
    usQty: 1,
    usUnit: 'portion',
    grams: 225
  }));

  const finalIngredients = [
    ...(pantryIngredients.length > 0
      ? pantryIngredients
      : [{ name: hasBeef ? 'Beef strips or ground beef' : 'Your main protein & vegetables', usQty: 1.5, usUnit: 'lbs', grams: 680 }]),
    { name: 'Olive oil or butter', usQty: 2, usUnit: 'tbsp', grams: 28 },
    { name: 'Garlic cloves, minced', usQty: 3, usUnit: 'cloves', grams: 9 },
    { name: 'Kosher salt & cracked black pepper', usQty: 1.5, usUnit: 'tsp', grams: 8 }
  ].filter(ing => isAllowed(ing.name));

  const mainNames = pantryIngredients.length > 0
    ? pantryIngredients.map(i => i.name).slice(0, 3).join(', ')
    : 'Custom Pantry Harvest';

  return {
    title: `Pantry Skillet: ${mainNames}`,
    category: category || 'Mains',
    tags: ['Weeknight', 'One-Pan', 'Pantry'],
    prepTime: 12,
    cookTime: 25,
    baseServings: 4,
    advancePrepHint: 'Portion and season your main ingredients ahead of time for a fast weeknight cook.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    notes: `A hearty, flavor-packed skillet meal starring ${mainNames.toLowerCase()}, seared with garlic and olive oil for a quick, satisfying dinner.`,
    ingredients: finalIngredients,
    steps: [
      `Prep and portion your available ingredients (${mainNames.toLowerCase()}) into even, bite-sized pieces.`,
      'Heat olive oil in a wide skillet over medium-high heat and sear heartier proteins or vegetables until golden brown.',
      'Add remaining vegetables, minced garlic, kosher salt, and black pepper, tossing for 4–5 minutes until tender and aromatic.'
    ]
  };
}

function getAICoachSuggestion(recipe, userQuery, restrictions) {
  const q = userQuery.toLowerCase();
  const restrictedMatches = findRestrictedMatches(recipe.ingredients, restrictions);

  if (q.includes('restrict') || q.includes('safe') || q.includes('swap') || (restrictedMatches.length > 0 && q.includes('fix'))) {
    if (restrictedMatches.length === 0) {
      return {
        summary: `Good news! Every ingredient in "${recipe.title}" already aligns with your dietary profile (${restrictions.join(', ') || 'no restrictions'}).`,
        swaps: []
      };
    }
    const swaps = restrictedMatches.map(item => {
      const lower = item.toLowerCase();
      if (lower.includes('pork') || lower.includes('bacon')) {
        return {
          originalMatch: 'pork',
          replacementName: 'Smoked beef bacon or diced turkey breast + ½ tsp smoked paprika',
          usQty: 6, usUnit: 'oz', grams: 170,
          reason: 'Delivers identical smoky, salty richness without pork.'
        };
      }
      if (lower.includes('pea')) {
        return {
          originalMatch: 'pea',
          replacementName: 'Diced zucchini or baby spinach (wilted at the end)',
          usQty: 1, usUnit: 'cup', grams: 130,
          reason: 'Adds fresh green color and tender texture without green peas.'
        };
      }
      return {
        originalMatch: item,
        replacementName: `Chef-approved ${item}-free alternative`,
        usQty: 1, usUnit: 'cup', grams: 120,
        reason: `Removes ${item} while preserving dish balance.`
      };
    });
    return {
      summary: `I found ${swaps.length} ingredient(s) matching your dietary exclusions (${restrictedMatches.join(', ')}). Apply the 1-click swaps below:`,
      swaps
    };
  }

  return {
    summary: `For "${recipe.title}", you can swap any missing aromatic or fat 1:1 (e.g., avocado oil for butter, shallots for yellow onion, or tamari for soy sauce) without altering cook times.`,
    swaps: []
  };
}

function buildEventMasterPlan(event, allRecipes) {
  const selectedRecipes = event.recipeIds
    .map(id => allRecipes.find(r => r.id === id))
    .filter(Boolean);

  const serveMins = parseTimeToMinutes(event.mealTime);
  const shoppingMap = new Map();

  selectedRecipes.forEach(recipe => {
    const ratio = (Number(event.guests) || recipe.baseServings) / recipe.baseServings;
    recipe.ingredients.forEach(ing => {
      const key = `${ing.name.trim().toLowerCase()}|${ing.usUnit.trim().toLowerCase()}`;
      if (shoppingMap.has(key)) {
        const existing = shoppingMap.get(key);
        existing.usQty += ing.usQty * ratio;
        existing.grams += ing.grams * ratio;
        if (!existing.dishes.includes(recipe.title)) existing.dishes.push(recipe.title);
      } else {
        shoppingMap.set(key, {
          name: ing.name,
          usQty: ing.usQty * ratio,
          usUnit: ing.usUnit,
          grams: ing.grams * ratio,
          dishes: [recipe.title]
        });
      }
    });
  });

  const dayBeforeTasks = selectedRecipes.map(r => ({
    dish: r.title,
    hint: r.advancePrepHint || `Review ingredients, measure spices, and pre-chop produce for ${r.title} the evening before.`
  }));

  const timelineItems = [];
  selectedRecipes.forEach(r => {
    const cookStart = serveMins - (Number(r.cookTime) || 20);
    const prepStart = cookStart - (Number(r.prepTime) || 10);

    if (r.prepTime > 0) {
      timelineItems.push({
        atMins: prepStart,
        timeLabel: formatClockMinutes(prepStart),
        phase: 'Prep',
        dish: r.title,
        detail: `Mise en place & active prep (${r.prepTime} mins): ${r.steps[0] || 'Measure and prep ingredients.'}`
      });
    }
    if (r.cookTime > 0) {
      timelineItems.push({
        atMins: cookStart,
        timeLabel: formatClockMinutes(cookStart),
        phase: 'Cook',
        dish: r.title,
        detail: `Start cooking (${r.cookTime} mins) so it finishes right at ${formatClockMinutes(serveMins)}.`
      });
    } else {
      timelineItems.push({
        atMins: prepStart,
        timeLabel: formatClockMinutes(prepStart),
        phase: 'Chill / Mix',
        dish: r.title,
        detail: `Mix/assemble (${r.prepTime || 10} mins) and chill until serving at ${formatClockMinutes(serveMins)}.`
      });
    }
  });

  timelineItems.push({
    atMins: serveMins,
    timeLabel: formatClockMinutes(serveMins),
    phase: 'Serve',
    dish: 'All Courses Ready!',
    detail: `Plate ${selectedRecipes.map(r => r.title).join(', ')} hot for ${event.guests} guests.`
  });

  timelineItems.sort((a, b) => a.atMins - b.atMins);

  return {
    selectedRecipes,
    shoppingList: Array.from(shoppingMap.values()),
    dayBeforeTasks,
    timelineItems
  };
}

export default function App() {
  const [users, setUsers] = useState(() => loadFromStorage(STORAGE_KEYS.USERS, []));
  const [currentUserId, setCurrentUserId] = useState(() => loadFromStorage(STORAGE_KEYS.ACTIVE_USER, null));
  const [cloudRecipes, setCloudRecipes] = useState(() => loadFromStorage(STORAGE_KEYS.RECIPES, []));
  const [events, setEvents] = useState(() => loadFromStorage(STORAGE_KEYS.EVENTS, INITIAL_EVENTS));
  const [savedMap, setSavedMap] = useState(() => loadFromStorage(STORAGE_KEYS.SAVED_MAP, {}));
  const [unitSystem, setUnitSystem] = useState(() => loadFromStorage(STORAGE_KEYS.UNIT_SYS, 'us'));

  // Sync local cache
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(currentUserId)); }, [currentUserId]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(cloudRecipes)); }, [cloudRecipes]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.SAVED_MAP, JSON.stringify(savedMap)); }, [savedMap]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.UNIT_SYS, JSON.stringify(unitSystem)); }, [unitSystem]);

  // --- REAL-TIME FIREBASE FIRESTORE LISTENERS ---
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    const unsubUsers = onSnapshot(collection(db, 'users'), (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setUsers(list);
    });

    const unsubRecipes = onSnapshot(collection(db, 'recipes'), (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setCloudRecipes(list);
    });

    const unsubEvents = onSnapshot(collection(db, 'events'), (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      if (list.length > 0) setEvents(list);
    });

    return () => {
      unsubUsers();
      unsubRecipes();
      unsubEvents();
    };
  }, []);

  // Merge starter recipes with cloud/custom recipes (respecting Owner-deleted starters)
  const recipes = useMemo(() => {
    const cloudIds = new Set(cloudRecipes.map(r => r.id));
    const visibleCloud = cloudRecipes.filter(r => !r.isDeletedStarter);
    const starters = STARTER_RECIPES.filter(s => !cloudIds.has(s.id));
    return [...visibleCloud, ...starters];
  }, [cloudRecipes]);

  // Cloud persistence helpers
  const persistUser = async (userObj) => {
    setUsers(prev => {
      const exists = prev.some(u => u.id === userObj.id);
      return exists ? prev.map(u => (u.id === userObj.id ? userObj : u)) : [...prev, userObj];
    });
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'users', userObj.id), userObj, { merge: true });
    }
  };

  const removeUserRecord = async (userId) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'users', userId));
    }
  };

  const persistRecipe = async (recipeObj) => {
    setCloudRecipes(prev => {
      const exists = prev.some(r => r.id === recipeObj.id);
      return exists ? prev.map(r => (r.id === recipeObj.id ? recipeObj : r)) : [recipeObj, ...prev];
    });
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'recipes', recipeObj.id), recipeObj, { merge: true });
    }
  };

  const removeRecipeRecord = async (recipeId) => {
    setCloudRecipes(prev => prev.filter(r => r.id !== recipeId));
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'recipes', recipeId));
    }
  };

  const persistEvent = async (eventObj) => {
    setEvents(prev => {
      const exists = prev.some(e => e.id === eventObj.id);
      return exists ? prev.map(e => (e.id === eventObj.id ? eventObj : e)) : [eventObj, ...prev];
    });
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'events', eventObj.id), eventObj, { merge: true });
    }
  };

  const removeEventRecord = async (eventId) => {
    setEvents(prev => prev.filter(e => e.id !== eventId));
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'events', eventId));
    }
  };

  const currentUser = useMemo(() => {
    if (!currentUserId) return null;
    return users.find(u => u.id === currentUserId) || null;
  }, [users, currentUserId]);

  const isCurrentUserOwner = !!(currentUser && currentUser.isOwner);
  const hasExistingOwner = useMemo(() => users.some(u => u.isOwner), [users]);
  const activeRestrictions = currentUser ? (currentUser.restrictions || []) : [];

  // Navigation & Filters
  const [activeTab, setActiveTab] = useState('cookbook');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTag, setSelectedTag] = useState('All');
  const [tagManagerOpen, setTagManagerOpen] = useState(false);
  const [confirmDeleteTagName, setConfirmDeleteTagName] = useState(null);

  // Account & Auth State
  const [accountSubTab, setAccountSubTab] = useState(() => (users.length === 0 ? 'switch_recover' : 'my_profile'));
  const [authMode, setAuthMode] = useState(() => (users.length === 0 ? 'register' : 'signin'));
  const [authDisplayName, setAuthDisplayName] = useState('');
  const [authUsername, setAuthUsername] = useState('');
  const [authPin, setAuthPin] = useState('');

  // Recovery State
  const [recoveryType, setRecoveryType] = useState('pin');
  const [recDisplayName, setRecDisplayName] = useState('');
  const [recIdentifier, setRecIdentifier] = useState('');
  const [recNewPin, setRecNewPin] = useState('');
  const [recoveredResult, setRecoveredResult] = useState(null);

  // Profile Edit State
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editUsername, setEditUsername] = useState('');
  const [editPin, setEditPin] = useState('');
  const [editRestrictionsText, setEditRestrictionsText] = useState('');
  const [deleteAccountConfirmText, setDeleteAccountConfirmText] = useState('');

  // Owner Admin Portal
  const [adminPortalOpen, setAdminPortalOpen] = useState(false);
  const [adminDeleteConfirmId, setAdminDeleteConfirmId] = useState(null);
  const [adminResetUserId, setAdminResetUserId] = useState(null);
  const [adminResetUsername, setAdminResetUsername] = useState('');
  const [adminResetPin, setAdminResetPin] = useState('');

  useEffect(() => {
    if (currentUser) {
      setEditDisplayName(currentUser.name || '');
      setEditUsername(currentUser.username || '');
      setEditPin(currentUser.pin || '');
      setEditRestrictionsText((currentUser.restrictions || []).join(', '));
      setDeleteAccountConfirmText('');
    }
  }, [currentUser?.id]);

  // Auto-dismissing Toast Banner
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = (title, body, type = 'info') => {
    if (typeof body === 'string' && ['info', 'success', 'warning'].includes(body)) {
      setToastMessage({ title, body: '', type: body });
    } else {
      setToastMessage({ title, body: body || '', type });
    }
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    const handleGlobalDismiss = () => setToastMessage(null);
    const listenerDelay = setTimeout(() => {
      window.addEventListener('pointerdown', handleGlobalDismiss);
    }, 80);
    return () => {
      clearTimeout(timer);
      clearTimeout(listenerDelay);
      window.removeEventListener('pointerdown', handleGlobalDismiss);
    };
  }, [toastMessage]);

  // Recipe Modal & Cook Mode
  const [openRecipeId, setOpenRecipeId] = useState(null);
  const [customServings, setCustomServings] = useState(null);
  const [cookMode, setCookMode] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [checkedSteps, setCheckedSteps] = useState({});
  const [confirmDeleteRecipeId, setConfirmDeleteRecipeId] = useState(null);

  // Pull-down from top of recipe card to close
  const [recipeSwipeStartY, setRecipeSwipeStartY] = useState(null);
  const [recipeSwipeOffset, setRecipeSwipeOffset] = useState(0);

  const handleRecipeTouchStart = (e) => {
    if (e.currentTarget.scrollTop <= 2) {
      setRecipeSwipeStartY(e.touches[0].clientY);
    } else {
      setRecipeSwipeStartY(null);
    }
  };

  const handleRecipeTouchMove = (e) => {
    if (recipeSwipeStartY === null) return;
    if (e.currentTarget.scrollTop > 2) {
      setRecipeSwipeStartY(null);
      setRecipeSwipeOffset(0);
      return;
    }
    const deltaY = e.touches[0].clientY - recipeSwipeStartY;
    if (deltaY > 0) setRecipeSwipeOffset(Math.min(deltaY, 220));
  };

  const handleRecipeTouchEnd = () => {
    if (recipeSwipeOffset > 90) setOpenRecipeId(null);
    setRecipeSwipeStartY(null);
    setRecipeSwipeOffset(0);
  };

  // AI Coach Modal
  const [aiCoachRecipeId, setAiCoachRecipeId] = useState(null);
  const [aiCoachInput, setAiCoachInput] = useState('');
  const [aiCoachResponse, setAiCoachResponse] = useState(null);
  const [isCoaching, setIsCoaching] = useState(false);

  // Create / Edit Recipe State
  const [editingRecipeId, setEditingRecipeId] = useState(null);
  const [createMode, setCreateMode] = useState('ai');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiCategory, setAiCategory] = useState('Mains');
  const [isGenerating, setIsGenerating] = useState(false);

  // Doc Upload State
  const [docRawText, setDocRawText] = useState('');
  const [docFileName, setDocFileName] = useState('');
  const [isParsingDoc, setIsParsingDoc] = useState(false);
  const [parsingStageText, setParsingStageText] = useState('Reading document...');

  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] = useState('Mains');
  const [draftTags, setDraftTags] = useState([]);
  const [draftTagInput, setDraftTagInput] = useState('');
  const [draftServings, setDraftServings] = useState(4);
  const [draftPrep, setDraftPrep] = useState(15);
  const [draftCook, setDraftCook] = useState(30);
  const [draftAdvancePrep, setDraftAdvancePrep] = useState('');
  const [draftNotes, setDraftNotes] = useState('');
  const [draftImage, setDraftImage] = useState('');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [draftShareCommunity, setDraftShareCommunity] = useState(false);
  const [draftIngredients, setDraftIngredients] = useState([{ name: '', usQty: 1, usUnit: 'cup', grams: 120 }]);
  const [draftSteps, setDraftSteps] = useState(['']);

  // Events State
  const [showEventBuilder, setShowEventBuilder] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null);
  const [evtTitle, setEvtTitle] = useState('');
  const [evtDate, setEvtDate] = useState('Sunday');
  const [evtTime, setEvtTime] = useState('18:00');
  const [evtGuests, setEvtGuests] = useState(8);
  const [evtRecipeIds, setEvtRecipeIds] = useState([]);
  const [evtSearchQuery, setEvtSearchQuery] = useState('');
  const [openEventId, setOpenEventId] = useState(null);
  const [eventDetailTab, setEventDetailTab] = useState('timeline');
  const [checkedEventSteps, setCheckedEventSteps] = useState({});
  const [checkedEventShopping, setCheckedEventShopping] = useState({});
  const [confirmDeleteEventId, setConfirmDeleteEventId] = useState(null);

  // Screen Wake Lock in Cook Mode
  useEffect(() => {
    let wakeLock = null;
    async function requestWakeLock() {
      if (cookMode && 'wakeLock' in navigator) {
        try {
          wakeLock = await navigator.wakeLock.request('screen');
        } catch (err) {}
      }
    }
    requestWakeLock();
    return () => {
      if (wakeLock) wakeLock.release().catch(() => {});
    };
  }, [cookMode]);

  const myCookbookRecipes = useMemo(() => {
    const list = !currentUser
      ? recipes.filter(r => r.isStarter)
      : recipes.filter(r => {
          const userSavedIds = currentUser.savedRecipeIds || savedMap[currentUser.id] || [];
          return r.isStarter || r.authorId === currentUser.id || userSavedIds.includes(r.id);
        });
    return [...list].sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }));
  }, [recipes, currentUser, savedMap]);

  const communityRecipes = useMemo(() => {
    return recipes
      .filter(r => r.isCommunity && !r.isStarter)
      .sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }));
  }, [recipes]);

  const myEvents = useMemo(() => {
    const activeOwnerKey = currentUser ? currentUser.id : 'guest';
    return events.filter(ev => ev.ownerId === activeOwnerKey || ev.ownerId === 'guest');
  }, [events, currentUser]);

  const allTagsDirectory = useMemo(() => {
    const sourceList = activeTab === 'community' ? communityRecipes : myCookbookRecipes;
    const map = new Map();
    sourceList.forEach(r => {
      (r.tags || []).forEach(t => {
        const clean = t.trim();
        if (!clean) return;
        const key = clean.toLowerCase();
        if (map.has(key)) map.get(key).count += 1;
        else map.set(key, { name: clean, count: 1 });
      });
    });
    return Array.from(map.values()).sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
    );
  }, [activeTab, communityRecipes, myCookbookRecipes]);

  const availableTags = useMemo(() => ['All', ...allTagsDirectory.map(t => t.name)], [allTagsDirectory]);

  const handleDeleteTagGlobally = async (tagToDelete) => {
    const lowerTarget = tagToDelete.toLowerCase();
    const affected = recipes.filter(
      r => r.tags && r.tags.some(t => t.toLowerCase() === lowerTarget)
    );
    for (const r of affected) {
      await persistRecipe({
        ...r,
        tags: r.tags.filter(t => t.toLowerCase() !== lowerTarget)
      });
    }
    if (selectedTag.toLowerCase() === lowerTarget) setSelectedTag('All');
    setConfirmDeleteTagName(null);
    showToast(`Deleted #${tagToDelete}`, 'Removed from recipes.', 'info');
  };

  const filterList = (list) => {
    return list.filter(r => {
      const matchesCat = selectedCategory === 'All' || r.category === selectedCategory;
      const matchesTag =
        selectedTag === 'All' ||
        (r.tags && r.tags.some(t => t.toLowerCase() === selectedTag.toLowerCase()));
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.authorName.toLowerCase().includes(q) ||
        (r.tags && r.tags.some(t => t.toLowerCase().includes(q))) ||
        r.ingredients.some(i => i.name.toLowerCase().includes(q));
      return matchesCat && matchesTag && matchesSearch;
    });
  };

  const openRecipe = recipes.find(r => r.id === openRecipeId) || null;
  const aiCoachRecipe = recipes.find(r => r.id === aiCoachRecipeId) || null;
  const openEvent = events.find(e => e.id === openEventId) || null;

  // --- ACCOUNT HANDLERS ---
  const handleRegisterNewProfile = async (e) => {
    e.preventDefault();
    const cleanName = authDisplayName.trim();
    const cleanUsername = authUsername.trim().toLowerCase().replace(/\s+/g, '');
    const cleanPin = authPin.trim();
    if (!cleanName || !cleanUsername || cleanPin.length !== 4) {
      showToast('Missing Info', 'Enter a Display Name, Username, and 4-Digit PIN.', 'warning');
      return;
    }
    if (users.some(u => u.username.toLowerCase() === cleanUsername)) {
      showToast('Username Taken', 'Choose a different username.', 'warning');
      return;
    }
    const isFirstEverAccount = users.length === 0;
    const newUser = {
      id: 'u_' + Date.now(),
      name: cleanName,
      username: cleanUsername,
      pin: cleanPin,
      avatar: isFirstEverAccount ? '👑' : '👨‍🍳',
      isOwner: isFirstEverAccount,
      isAdmin: isFirstEverAccount,
      restrictions: [],
      savedRecipeIds: []
    };
    await persistUser(newUser);
    setCurrentUserId(newUser.id);
    setAuthDisplayName('');
    setAuthUsername('');
    setAuthPin('');
    setAccountSubTab('my_profile');
    showToast(
      isFirstEverAccount
        ? `Welcome ${cleanName}! You are the App Owner.`
        : `Welcome ${cleanName}! Private account created.`,
      'success'
    );
  };

  const handleSwitchOrRecoverSignIn = (e) => {
    e.preventDefault();
    const cleanUsername = authUsername.trim().toLowerCase();
    const cleanPin = authPin.trim();
    const found = users.find(u => u.username.toLowerCase() === cleanUsername && u.pin === cleanPin);
    if (!found) {
      showToast('Invalid Login', 'No account matched that Username + 4-Digit PIN.', 'warning');
      return;
    }
    setCurrentUserId(found.id);
    setAuthUsername('');
    setAuthPin('');
    setAccountSubTab('my_profile');
    showToast(`Signed in as ${found.name}!`, 'success');
  };

  const handleAccountRecovery = async (e) => {
    e.preventDefault();
    const cleanName = recDisplayName.trim().toLowerCase();
    const cleanId = recIdentifier.trim().toLowerCase();

    if (!cleanName || !cleanId) {
      showToast('Missing Details', 'Please fill out all fields to verify your account.', 'warning');
      return;
    }

    if (recoveryType === 'pin') {
      const cleanNew = recNewPin.trim();
      if (cleanNew.length !== 4) {
        showToast('Invalid PIN', 'Enter a new 4-digit PIN.', 'warning');
        return;
      }
      const matchedUser = users.find(
        u => u.name.trim().toLowerCase() === cleanName && u.username.toLowerCase() === cleanId
      );
      if (!matchedUser) {
        showToast('No Match Found', 'Display Name and Username did not match any account.', 'warning');
        return;
      }
      await persistUser({ ...matchedUser, pin: cleanNew });
      setCurrentUserId(matchedUser.id);
      setRecDisplayName('');
      setRecIdentifier('');
      setRecNewPin('');
      setRecoveredResult(null);
      setAccountSubTab('my_profile');
      showToast('PIN Reset!', `You are now signed in as ${matchedUser.name}.`, 'success');
    } else {
      const matchedUser = users.find(
        u => u.name.trim().toLowerCase() === cleanName && u.pin === cleanId
      );
      if (!matchedUser) {
        setRecoveredResult(null);
        showToast('No Match Found', 'Display Name and 4-Digit PIN did not match any account.', 'warning');
        return;
      }
      setRecoveredResult(matchedUser);
      showToast('Username Found!', `Your username is @${matchedUser.username}`, 'success');
    }
  };

  const handleOwnerResetUserLogin = async (e) => {
    e.preventDefault();
    if (!isCurrentUserOwner || !adminResetUserId) return;
    const cleanUser = adminResetUsername.trim().toLowerCase().replace(/\s+/g, '');
    const cleanPin = adminResetPin.trim();

    if (!cleanUser || cleanPin.length !== 4) {
      showToast('Invalid Credentials', 'Enter a valid username and 4-digit PIN.', 'warning');
      return;
    }
    if (users.some(u => u.id !== adminResetUserId && u.username.toLowerCase() === cleanUser)) {
      showToast('Username Taken', 'Another family member already uses that username.', 'warning');
      return;
    }

    const targetUser = users.find(u => u.id === adminResetUserId);
    if (targetUser) {
      await persistUser({ ...targetUser, username: cleanUser, pin: cleanPin });
    }
    setAdminResetUserId(null);
    setAdminResetUsername('');
    setAdminResetPin('');
    showToast('Login Updated', `${targetUser?.name || 'User'}’s username/PIN was updated.`, 'success');
  };

  const handleSaveProfileChanges = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const cleanName = editDisplayName.trim() || currentUser.name;
    const cleanUser = editUsername.trim().toLowerCase().replace(/\s+/g, '') || currentUser.username;
    const cleanPin = editPin.trim().length === 4 ? editPin.trim() : currentUser.pin;

    if (users.some(u => u.id !== currentUser.id && u.username.toLowerCase() === cleanUser)) {
      showToast('Username Taken', 'That username is already in use.', 'warning');
      return;
    }

    const parsedRestrictions = editRestrictionsText
      .split(',')
      .map(s => s.trim().toLowerCase())
      .filter(Boolean);

    await persistUser({
      ...currentUser,
      name: cleanName,
      username: cleanUser,
      pin: cleanPin,
      restrictions: parsedRestrictions
    });
    showToast('Profile Saved!', 'Your settings and dietary exclusions are synced.', 'success');
  };

  const handleClaimOwnership = async () => {
    if (!currentUser || hasExistingOwner) return;
    await persistUser({ ...currentUser, isOwner: true, isAdmin: true, avatar: '👑' });
    showToast('App Ownership Claimed!', 'The Admin Portal Crown icon is now unlocked in the header.', 'success');
  };

  const handleSignOutToGuest = () => {
    setCurrentUserId(null);
    setAdminPortalOpen(false);
    setAccountSubTab('switch_recover');
    showToast('Signed Out', 'You are now in a blank Guest Session.', 'info');
  };

  const handleDeleteMyAccount = async () => {
    if (!currentUser) return;
    if (deleteAccountConfirmText.trim().toUpperCase() !== 'DELETE') {
      showToast('Confirmation Required', 'Type DELETE in the box to permanently remove your account.', 'warning');
      return;
    }
    const deletedId = currentUser.id;
    const deletedName = currentUser.name;

    await removeUserRecord(deletedId);
    for (const r of cloudRecipes.filter(r => r.authorId === deletedId)) {
      await removeRecipeRecord(r.id);
    }
    for (const ev of events.filter(ev => ev.ownerId === deletedId)) {
      await removeEventRecord(ev.id);
    }

    setCurrentUserId(null);
    setDeleteAccountConfirmText('');
    setAccountSubTab('switch_recover');
    setAuthMode('register');
    showToast('Account Deleted', `${deletedName}’s account was permanently removed.`, 'info');
  };

  const handleToggleUserAdmin = async (targetUserId) => {
    if (!isCurrentUserOwner) return;
    const target = users.find(u => u.id === targetUserId);
    if (target && !target.isOwner) {
      await persistUser({ ...target, isAdmin: !target.isAdmin });
    }
  };

  const handleOwnerDeleteUserAccount = async (targetUserId) => {
    if (!isCurrentUserOwner || targetUserId === currentUser.id) return;
    const target = users.find(u => u.id === targetUserId);
    await removeUserRecord(targetUserId);
    for (const r of cloudRecipes.filter(r => r.authorId === targetUserId)) {
      await removeRecipeRecord(r.id);
    }
    setAdminDeleteConfirmId(null);
    showToast('Account Removed', `${target?.name || 'User'}’s account was deleted by Owner.`, 'info');
  };

  // --- RECIPE & AI HANDLERS ---
  const handleOpenRecipe = (recipe) => {
    setOpenRecipeId(recipe.id);
    setCustomServings(recipe.baseServings);
    setCookMode(false);
    setCheckedIngredients({});
    setCheckedSteps({});
    setConfirmDeleteRecipeId(null);
  };

  const handleOpenAICoach = (e, recipe) => {
    e.stopPropagation();
    setAiCoachRecipeId(recipe.id);
    const matches = findRestrictedMatches(recipe.ingredients, activeRestrictions);
    if (matches.length > 0) {
      const defaultPrompt = `Substitute my restricted ingredients (${matches.join(', ')})`;
      setAiCoachInput(defaultPrompt);
      handleRunAICoach(defaultPrompt, recipe);
    } else {
      setAiCoachInput('');
      setAiCoachResponse(null);
    }
  };

  const handleRunAICoach = async (customQ, targetRecipeOverride) => {
    const targetRecipe = targetRecipeOverride || aiCoachRecipe;
    const queryToUse = customQ || aiCoachInput;
    if (!queryToUse.trim() || !targetRecipe) return;
    setAiCoachInput(queryToUse);
    setIsCoaching(true);
    try {
      const res = await fetch('/api/ai-chef', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'coach',
          recipe: targetRecipe,
          userQuery: queryToUse,
          restrictions: activeRestrictions
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Server error (${res.status})`);
      }
      setAiCoachResponse({
        summary: data.summary || 'Here are my substitution suggestions:',
        swaps: Array.isArray(data.swaps) ? data.swaps : []
      });
    } catch (err) {
      const fallback = getAICoachSuggestion(targetRecipe, queryToUse, activeRestrictions);
      setAiCoachResponse({
        ...fallback,
        summary: `⚠️ AI Connection Note (${err.message}): Make sure api/ai-chef.js is in your root /api folder and GEMINI_API_KEY is set in Vercel.`
      });
    } finally {
      setIsCoaching(false);
    }
  };
  
  const handleApplyAISwap = async (swap) => {
    if (!aiCoachRecipe) return;
    const applySwapToList = (ingredientsList) =>
      ingredientsList.map(ing => {
        if (ing.name.toLowerCase().includes(swap.originalMatch.toLowerCase())) {
          return {
            name: swap.replacementName,
            usQty: swap.usQty,
            usUnit: swap.usUnit,
            grams: swap.grams
          };
        }
        return ing;
      });

    const isUserOwnedPrivateOrCustom =
      currentUser && aiCoachRecipe.authorId === currentUser.id && !aiCoachRecipe.isStarter;

    if (isUserOwnedPrivateOrCustom) {
      await persistRecipe({ ...aiCoachRecipe, ingredients: applySwapToList(aiCoachRecipe.ingredients) });
      setAiCoachResponse(prev => ({
        ...prev,
        summary: `✅ Updated "${aiCoachRecipe.title}" with ${swap.replacementName}!`
      }));
      showToast('Recipe Updated', `Swapped in ${swap.replacementName}.`, 'success');
    } else if (currentUser) {
      const forkedRecipe = {
        ...aiCoachRecipe,
        id: 'rec_' + Date.now(),
        title: `${aiCoachRecipe.title} (Custom)`,
        authorId: currentUser.id,
        authorName: currentUser.name,
        isStarter: false,
        isCommunity: false,
        ingredients: applySwapToList(aiCoachRecipe.ingredients)
      };
      await persistRecipe(forkedRecipe);
      setOpenRecipeId(forkedRecipe.id);
      setAiCoachRecipeId(forkedRecipe.id);
      setAiCoachResponse(prev => ({
        ...prev,
        summary: `✅ Saved a private copy "${forkedRecipe.title}" with ${swap.replacementName}!`
      }));
      showToast('Saved Custom Copy', 'Original community recipe remains unchanged.', 'success');
    } else {
      showToast('Sign In Required', 'Sign in on the Profile tab to save customized recipes.', 'warning');
    }
  };

  const handleToggleCommunityShare = async (recipeId) => {
    const target = recipes.find(r => r.id === recipeId);
    if (target) {
      await persistRecipe({ ...target, isCommunity: !target.isCommunity });
    }
  };

  const handleSaveCommunityRecipe = async (recipe) => {
    if (!currentUser) {
      showToast('Sign In Required', 'Sign in on the Profile tab to save community recipes.', 'warning');
      setActiveTab('profile');
      return;
    }
    const currentSaved = currentUser.savedRecipeIds || savedMap[currentUser.id] || [];
    const alreadySaved = currentSaved.includes(recipe.id);
    const matches = findRestrictedMatches(recipe.ingredients, activeRestrictions);

    const nextSaved = alreadySaved
      ? currentSaved.filter(id => id !== recipe.id)
      : [...currentSaved, recipe.id];

    setSavedMap(prev => ({ ...prev, [currentUser.id]: nextSaved }));
    await persistUser({ ...currentUser, savedRecipeIds: nextSaved });

    if (alreadySaved) {
      showToast('Removed from Cookbook', `"${recipe.title}" removed from your list.`, 'info');
    } else if (matches.length > 0) {
      showToast(
        '⚠️ Dietary Restriction Alert!',
        `Contains ${matches.join(', ')}. Tap ✨ AI Sous-Chef on the card to swap them out!`,
        'warning'
      );
    } else {
      showToast('Saved to Cookbook', `"${recipe.title}" added to ${currentUser.name}’s cookbook.`, 'success');
    }
  };

  const handleCopyText = (text, label = 'Shopping List') => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(`${label} Copied`, 'Copied to your clipboard.', 'success');
    } catch (err) {
      showToast('Copy Failed', 'Could not access clipboard.', 'warning');
    }
    document.body.removeChild(textarea);
  };

  const handleGenerateWithAI = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai-chef', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'prompt',
          promptText: aiPrompt,
          category: aiCategory,
          restrictions: activeRestrictions
        })
      });
      const generated = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(generated.error || `HTTP ${res.status}`);
      const fallback = buildFallbackPantryRecipe(aiPrompt, aiCategory, activeRestrictions);

      setDraftTitle(generated.title || fallback.title);
      setDraftCategory(generated.category || aiCategory);
      setDraftTags(Array.isArray(generated.tags) ? generated.tags : fallback.tags);
      setDraftTagInput('');
      setDraftServings(generated.baseServings || 4);
      setDraftPrep(generated.prepTime || 15);
      setDraftCook(generated.cookTime || 25);
      setDraftAdvancePrep(generated.advancePrepHint || '');
      setDraftNotes(generated.notes || fallback.notes);
      setDraftImage(fallback.image);
      setDraftIngredients(generated.ingredients || fallback.ingredients);
      setDraftSteps(generated.steps || fallback.steps);
      setCreateMode('manual');
      showToast('AI Recipe Created', 'Review or tweak your custom recipe below, then hit Save!', 'success');
    } catch (err) {
      const fallback = buildFallbackPantryRecipe(aiPrompt, aiCategory, activeRestrictions);
      setDraftTitle(fallback.title);
      setDraftCategory(fallback.category);
      setDraftTags(fallback.tags || []);
      setDraftTagInput('');
      setDraftServings(fallback.baseServings);
      setDraftPrep(fallback.prepTime);
      setDraftCook(fallback.cookTime);
      setDraftAdvancePrep(fallback.advancePrepHint || '');
      setDraftNotes(fallback.notes);
      setDraftImage(fallback.image || '');
      setDraftIngredients(fallback.ingredients);
      setDraftSteps(fallback.steps);
      setCreateMode('manual');
      showToast('Offline Recipe Fallback Used', `API note: ${(err?.message || 'Offline').slice(0, 120)}`, 'warning');
    } finally {
      setIsGenerating(false);
    }
  };

  const parseDocumentLocally = (rawText, fileNameHint) => {
    const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const title =
      lines[0]?.replace(/^#+\s*/, '').slice(0, 80) ||
      (fileNameHint ? fileNameHint.replace(/\.[^.]+$/, '') : 'Imported Document Recipe');
    const ingredients = [];
    const steps = [];
    let section = 'auto';
    const unitRegex = /^(\d+(?:[./]\d+)?(?:\s+\d+\/\d+)?)\s*(cups?|tbsp|tablespoons?|tsp|teaspoons?|lbs?|pounds?|oz|ounces?|grams?|g|kg|ml|cloves?|cans?|slices?|pieces?|sticks?)\b\s*(.*)$/i;
    const unitGramsMap = {
      cup: 240, cups: 240, tbsp: 15, tablespoon: 15, tablespoons: 15,
      tsp: 5, teaspoon: 5, teaspoons: 5, lb: 454, lbs: 454, pound: 454, pounds: 454,
      oz: 28, ounce: 28, ounces: 28, g: 1, gram: 1, grams: 1, kg: 1000,
      clove: 3, cloves: 3, stick: 113, sticks: 113
    };

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      if (/^ingredients?:?$/i.test(line)) { section = 'ingredients'; continue; }
      if (/^(instructions?|directions?|steps?|method|preparation):?$/i.test(line)) { section = 'steps'; continue; }
      if (/^(prep(\s*time)?|cook(\s*time)?|total(\s*time)?|ready\s*in|serving\s*size|yield|servings|calories|author|course|cuisine)\s*:.*$/i.test(line)) {
        continue;
      }
      const cleanedLine = line.replace(/^[-•*]\s*/, '');
      const match = cleanedLine.match(unitRegex);
      if (section === 'ingredients' || (section === 'auto' && match)) {
        if (match) {
          const qtyVal = parseFloat(match[1]) || 1;
          const unitStr = match[2].toLowerCase();
          const nameStr = match[3] || cleanedLine;
          const estGrams = Math.round(qtyVal * (unitGramsMap[unitStr] || 100));
          ingredients.push({ name: nameStr, usQty: qtyVal, usUnit: unitStr, grams: estGrams });
        } else {
          ingredients.push({ name: cleanedLine, usQty: 1, usUnit: 'item', grams: 100 });
        }
      } else {
        const stepText = line.replace(/^\d+[.)]\s*/, '');
        if (stepText.length > 3) steps.push(stepText);
      }
    }

    return {
      title,
      category: 'Mains',
      tags: ['Imported'],
      baseServings: 4,
      prepTime: 15,
      cookTime: 30,
      advancePrepHint: 'Prep and measure ingredients ahead of time.',
      notes: `A classic homemade dish (${title}) imported from ${fileNameHint || 'your document'}.`,
      ingredients: ingredients.length ? ingredients : [{ name: 'See imported notes', usQty: 1, usUnit: 'batch', grams: 250 }],
      steps: steps.length ? steps : ['Follow imported preparation steps.']
    };
  };

  const parseDocumentWithAI = async (rawText, fileNameHint) => {
    if (!rawText || !rawText.trim()) {
      showToast('Upload a .doc/.docx/.txt file or paste text from Google Docs first.', 'warning');
      return;
    }
    setIsParsingDoc(true);
    setParsingStageText('Reading document & identifying ingredients...');
    const t1 = setTimeout(() => setParsingStageText('Converting measurements & estimating grams...'), 900);
    const t2 = setTimeout(() => setParsingStageText('Structuring cooking steps & advance prep...'), 1900);
    try {
      const res = await fetch('/api/ai-chef', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'doc', rawText, fileNameHint })
      });
      const parsed = res.ok ? await res.json() : parseDocumentLocally(rawText, fileNameHint);

      setDraftTitle(parsed.title || 'Imported Recipe');
      setDraftCategory(parsed.category || 'Mains');
      setDraftTags(Array.isArray(parsed.tags) ? parsed.tags : []);
      setDraftTagInput('');
      setDraftServings(parsed.baseServings || 4);
      setDraftPrep(parsed.prepTime || 15);
      setDraftCook(parsed.cookTime || 30);
      setDraftAdvancePrep(parsed.advancePrepHint || '');
      setDraftNotes(parsed.notes || '');
      setDraftIngredients(parsed.ingredients || [{ name: '', usQty: 1, usUnit: 'cup', grams: 120 }]);
      setDraftSteps(parsed.steps || ['']);
      setCreateMode('manual');
      showToast('Recipe Extracted!', 'Review the imported fields below and tap Save.', 'success');
    } catch (err) {
      const fallback = parseDocumentLocally(rawText, fileNameHint);
      setDraftTitle(fallback.title);
      setDraftCategory(fallback.category);
      setDraftTags(fallback.tags);
      setDraftTagInput('');
      setDraftServings(fallback.baseServings);
      setDraftPrep(fallback.prepTime);
      setDraftCook(fallback.cookTime);
      setDraftAdvancePrep(fallback.advancePrepHint);
      setDraftNotes(fallback.notes);
      setDraftIngredients(fallback.ingredients);
      setDraftSteps(fallback.steps);
      setCreateMode('manual');
      showToast('Recipe Imported!', 'Review your parsed recipe below and tap Save.', 'success');
    } finally {
      clearTimeout(t1);
      clearTimeout(t2);
      setIsParsingDoc(false);
    }
  };

  const handleDocFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocFileName(file.name);
    setIsParsingDoc(true);
    setParsingStageText(`Opening ${file.name}...`);

    try {
      const lowerName = file.name.toLowerCase();
      let extractedText = '';

      if (lowerName.endsWith('.docx')) {
        const arrayBuffer = await file.arrayBuffer();
        extractedText = await extractDocxArrayBuffer(arrayBuffer);
      } else {
        const rawBuffer = await file.arrayBuffer();
        const decoder = new TextDecoder('utf-8', { fatal: false });
        const decoded = decoder.decode(rawBuffer);
        extractedText = decoded
          .replace(/<[^>]+>/g, ' ')
          .replace(/[^\x20-\x7E\r\n\t]/g, ' ')
          .replace(/\s{3,}/g, '\n');
      }

      setDocRawText(extractedText.trim());
      await parseDocumentWithAI(extractedText.trim(), file.name);
    } catch (err) {
      setIsParsingDoc(false);
      showToast('Could not read file. Try exporting from Google Docs as .docx or pasting the text below.', 'warning');
    } finally {
      e.target.value = '';
    }
  };

  const resetRecipeForm = () => {
    setEditingRecipeId(null);
    setDraftTitle('');
    setDraftCategory('Mains');
    setDraftTags([]);
    setDraftTagInput('');
    setDraftServings(4);
    setDraftPrep(15);
    setDraftCook(30);
    setDraftAdvancePrep('');
    setDraftNotes('');
    setDraftImage('');
    setDraftShareCommunity(false);
    setDraftIngredients([{ name: '', usQty: 1, usUnit: 'cup', grams: 120 }]);
    setDraftSteps(['']);
  };

  const handleDraftPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const compressedDataUrl = await compressDishImage(file);
      setDraftImage(compressedDataUrl);
      showToast('Photo Attached!', 'Your dish photo will save with this recipe.', 'success');
    } catch (err) {
      showToast('Photo Upload Failed', 'Try a different JPG or PNG image.', 'warning');
    } finally {
      setIsUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleDirectRecipePhotoUpdate = async (e, recipe) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!currentUser) {
      showToast('Sign In Required', 'Sign in on the Profile tab to upload your own dish photos.', 'warning');
      e.target.value = '';
      return;
    }
    try {
      const compressedDataUrl = await compressDishImage(file);
      const canEditDirectly =
        (recipe.authorId === currentUser.id && !recipe.isStarter) ||
        (recipe.isStarter && isCurrentUserOwner);

      if (canEditDirectly) {
        await persistRecipe({ ...recipe, image: compressedDataUrl });
        showToast(
          'Photo Updated!',
          recipe.isStarter ? 'Starter recipe photo updated for everyone.' : 'Your recipe photo was updated.',
          'success'
        );
      } else {
        const personalCopy = {
          ...recipe,
          id: 'rec_' + Date.now(),
          title: `${recipe.title} (My Version)`,
          authorId: currentUser.id,
          authorName: currentUser.name,
          isStarter: false,
          isCommunity: false,
          image: compressedDataUrl
        };
        await persistRecipe(personalCopy);
        setOpenRecipeId(personalCopy.id);
        showToast('Saved Personal Copy with Your Photo!', 'Original Community recipe stays untouched.', 'success');
      }
    } catch (err) {
      showToast('Photo Upload Failed', 'Could not process that image.', 'warning');
    } finally {
      e.target.value = '';
    }
  };

  const handleStartEditRecipe = (recipe) => {
    if (!currentUser) {
      showToast('Sign In Required', 'Sign in on the Profile tab to customize and save recipes.', 'warning');
      setOpenRecipeId(null);
      setActiveTab('profile');
      return;
    }
    const isDirectOwner = recipe.authorId === currentUser.id && !recipe.isStarter;

    if (isDirectOwner) {
      setEditingRecipeId(recipe.id);
      setDraftTitle(recipe.title);
      setDraftCategory(recipe.category);
      setDraftTags(Array.isArray(recipe.tags) ? [...recipe.tags] : []);
      setDraftTagInput('');
      setDraftServings(recipe.baseServings);
      setDraftPrep(recipe.prepTime);
      setDraftCook(recipe.cookTime);
      setDraftAdvancePrep(recipe.advancePrepHint || '');
      setDraftNotes(recipe.notes || '');
      setDraftImage(recipe.image || '');
      setDraftShareCommunity(!!recipe.isCommunity);
    } else {
      setEditingRecipeId(null);
      setDraftTitle(`${recipe.title} (My Version)`);
      setDraftCategory(recipe.category);
      setDraftTags(Array.isArray(recipe.tags) ? [...recipe.tags] : []);
      setDraftTagInput('');
      setDraftServings(recipe.baseServings);
      setDraftPrep(recipe.prepTime);
      setDraftCook(recipe.cookTime);
      setDraftAdvancePrep(recipe.advancePrepHint || '');
      setDraftNotes(recipe.notes || '');
      setDraftImage(recipe.image || '');
      setDraftShareCommunity(false);
      showToast('Customizing Personal Copy', 'Saving creates your own private copy without altering the original.', 'info');
    }

    setDraftIngredients(recipe.ingredients.map(i => ({ ...i })));
    setDraftSteps([...recipe.steps]);
    setCreateMode('manual');
    setOpenRecipeId(null);
    setActiveTab('create');
  };

  const handleSaveRecipeForm = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      showToast('Sign In Required', 'Sign in on the Profile tab to save recipes.', 'warning');
      setActiveTab('profile');
      return;
    }
    if (!draftTitle.trim()) return;
    const cleanIngredients = draftIngredients
      .filter(i => i.name.trim() !== '')
      .map(i => ({
        ...i,
        usQty: parseFloat(i.usQty) || 0,
        grams: parseFloat(i.grams) || 0
      }));
    const cleanSteps = draftSteps.filter(s => s.trim() !== '');
    const pendingTag = draftTagInput.trim().replace(/^#/, '');
    const finalTags =
      pendingTag && !draftTags.some(t => t.toLowerCase() === pendingTag.toLowerCase())
        ? [...draftTags, pendingTag]
        : draftTags;

    if (editingRecipeId) {
      const existing = recipes.find(r => r.id === editingRecipeId);
      await persistRecipe({
        ...(existing || {}),
        id: editingRecipeId,
        title: draftTitle.trim(),
        category: draftCategory,
        tags: finalTags,
        authorId: currentUser.id,
        authorName: currentUser.name,
        isStarter: false,
        baseServings: Number(draftServings) || 4,
        prepTime: Number(draftPrep) || 10,
        cookTime: Number(draftCook) || 20,
        advancePrepHint: draftAdvancePrep.trim(),
        notes: draftNotes.trim(),
        image:
          draftImage.trim() ||
          existing?.image ||
          'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80',
        isCommunity: draftShareCommunity,
        ingredients: cleanIngredients.length ? cleanIngredients : existing?.ingredients || [],
        steps: cleanSteps.length ? cleanSteps : existing?.steps || []
      });
      showToast('Recipe Updated!', `"${draftTitle.trim()}" changes saved.`, 'success');
    } else {
      const newRec = {
        id: 'rec_' + Date.now(),
        title: draftTitle.trim(),
        category: draftCategory,
        tags: finalTags,
        authorId: currentUser.id,
        authorName: currentUser.name,
        isStarter: false,
        isCommunity: draftShareCommunity,
        prepTime: Number(draftPrep) || 10,
        cookTime: Number(draftCook) || 20,
        baseServings: Number(draftServings) || 4,
        advancePrepHint: draftAdvancePrep.trim() || 'Prep and measure ingredients ahead of time.',
        image:
          draftImage.trim() ||
          'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80',
        notes: draftNotes.trim() || `Created by ${currentUser.name}.`,
        ingredients: cleanIngredients.length
          ? cleanIngredients
          : [{ name: 'Salt to taste', usQty: 1, usUnit: 'tsp', grams: 5 }],
        steps: cleanSteps.length ? cleanSteps : ['Prepare ingredients and cook to taste.']
      };
      await persistRecipe(newRec);
      showToast('Recipe Saved!', `"${newRec.title}" added to ${currentUser.name}’s cookbook.`, 'success');
    }

    resetRecipeForm();
    setActiveTab('cookbook');
  };

  const handleDeleteRecipe = async (recipeId) => {
    const isStarterRecipe = STARTER_RECIPES.some(s => s.id === recipeId);
    if (isStarterRecipe) {
      await persistRecipe({ id: recipeId, isDeletedStarter: true });
    } else {
      await removeRecipeRecord(recipeId);
    }
    setOpenRecipeId(null);
    setConfirmDeleteRecipeId(null);
    showToast(
      'Recipe Deleted',
      isStarterRecipe ? 'Starter recipe removed for everyone.' : 'Removed from your cookbook.',
      'info'
    );
  };

  // --- EVENT HANDLERS ---
  const resetEventForm = () => {
    setEditingEventId(null);
    setEvtTitle('');
    setEvtDate('Sunday');
    setEvtTime('18:00');
    setEvtGuests(8);
    setEvtRecipeIds([]);
  };

  const handleStartNewEvent = () => {
    resetEventForm();
    setShowEventBuilder(true);
  };

  const handleStartEditEvent = (ev) => {
    setEditingEventId(ev.id);
    setEvtTitle(ev.title);
    setEvtDate(ev.mealDate);
    setEvtTime(ev.mealTime);
    setEvtGuests(ev.guests);
    setEvtRecipeIds([...ev.recipeIds]);
    setOpenEventId(null);
    setShowEventBuilder(true);
  };

  const handleToggleRecipeInEvent = (recId) => {
    setEvtRecipeIds(prev => (prev.includes(recId) ? prev.filter(id => id !== recId) : [...prev, recId]));
  };

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    if (!evtTitle.trim() || evtRecipeIds.length === 0) {
      showToast('Select Courses', 'Enter an event name and select at least 1 recipe.', 'warning');
      return;
    }
    const ownerKey = currentUser ? currentUser.id : 'guest';
    const eventObj = {
      id: editingEventId || 'evt_' + Date.now(),
      ownerId: ownerKey,
      title: evtTitle.trim(),
      mealDate: evtDate,
      mealTime: evtTime,
      guests: Number(evtGuests) || 4,
      recipeIds: evtRecipeIds
    };
    await persistEvent(eventObj);
    if (!editingEventId) setOpenEventId(eventObj.id);
    showToast(
      editingEventId ? 'Event Updated!' : 'Event Meal Planned!',
      'Master timeline, day-before prep, and grocery list generated.',
      'success'
    );
    resetEventForm();
    setShowEventBuilder(false);
  };

  const handleDeleteEvent = async (eventId) => {
    await removeEventRecord(eventId);
    setOpenEventId(null);
    setConfirmDeleteEventId(null);
    showToast('Event Deleted', 'Event meal plan removed.', 'info');
  };

  const categories = ['All', 'Mains', 'Sides', 'Baking', 'Breakfast', 'Sauces & Rubs', 'Drinks & Cocktails'];

  return (
    <div className="min-h-screen pb-28">
      {/* TOAST BANNER */}
      {toastMessage && (
        <div className="fixed top-16 inset-x-0 z-50 px-4 pointer-events-none flex justify-center">
          <div
            onClick={() => setToastMessage(null)}
            className={`pointer-events-auto max-w-md w-full rounded-2xl p-4 shadow-xl border animate-slide-up flex items-start justify-between gap-3 cursor-pointer ${
              toastMessage.type === 'warning'
                ? 'bg-red-600 text-white border-red-700'
                : toastMessage.type === 'success'
                ? 'bg-olive text-white border-olive'
                : 'bg-espresso text-cream border-espresso'
            }`}
          >
            <div>
              <h4 className="font-bold text-sm">{toastMessage.title}</h4>
              {toastMessage.body && <p className="text-xs opacity-95 mt-0.5 leading-relaxed">{toastMessage.body}</p>}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setToastMessage(null);
              }}
              className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold shrink-0 flex items-center justify-center"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* TOP HEADER */}
      <header className="sticky top-0 z-30 bg-cream/95 backdrop-blur border-b border-borderWarm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-parchment border border-borderWarm flex items-center justify-center shadow-sm overflow-hidden">
              <BraiseBotMascot size={36} animated={false} cropped={true} uid="header_badge" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-espresso leading-tight tracking-tight flex items-center gap-1.5">
                Braise &amp; Bot
                {isFirebaseConfigured && (
                  <span className="w-2 h-2 rounded-full bg-olive" title="Cloud Sync Connected" />
                )}
              </h1>
              <p className="text-xs text-muted">Family Cookbook &amp; AI Sous-Chef</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isCurrentUserOwner && (
              <button
                onClick={() => setAdminPortalOpen(true)}
                className="w-9 h-9 rounded-full bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shadow-xs hover:bg-amber-200 transition"
                title="Chef / Admin Portal"
              >
                👑
              </button>
            )}

            <button
              onClick={() => {
                setActiveTab('profile');
                if (!currentUser) setAccountSubTab('switch_recover');
              }}
              className="flex items-center gap-2 bg-white border border-borderWarm px-3 py-1.5 rounded-xl shadow-sm hover:border-terracotta transition"
            >
              <span className="text-base">{currentUser ? currentUser.avatar : '👤'}</span>
              <span className="text-xs font-semibold text-espresso">
                {currentUser ? currentUser.name : 'Guest'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-4xl mx-auto px-4 pt-5">
        {(activeTab === 'cookbook' || activeTab === 'community') && (
          <div>
            <div className="flex flex-col sm:flex-row gap-3 mb-3">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-2.5 flex items-center justify-center pointer-events-none">
                  <SearchKitchenIcon />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search recipes, ingredients, or #tags..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-borderWarm rounded-xl text-sm focus:outline-none focus:border-terracotta"
                />
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition ${
                      selectedCategory === cat
                        ? 'bg-terracotta text-white border-terracotta'
                        : 'bg-white text-muted border-borderWarm hover:text-espresso'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {availableTags.length > 1 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmDeleteTagName(null);
                    setTagManagerOpen(true);
                  }}
                  className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-parchment text-espresso border border-borderWarm hover:border-terracotta whitespace-nowrap shrink-0 flex items-center gap-1"
                >
                  <span>🏷️</span>
                  <span>All Tags ({allTagsDirectory.length})</span>
                </button>

                {availableTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border transition ${
                      selectedTag === tag
                        ? 'bg-olive text-white border-olive shadow-xs'
                        : 'bg-white/90 text-muted border-borderWarm hover:text-espresso hover:border-olive/50'
                    }`}
                  >
                    {tag === 'All' ? 'All Tags' : `#${tag}`}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-espresso">
                  {currentUser && activeTab === 'cookbook'
                    ? `${currentUser.name}’s Cookbook`
                    : activeTab === 'cookbook'
                    ? 'Starter Family Cookbook'
                    : 'Family Community Board'}
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  {activeTab === 'cookbook'
                    ? 'Starter recipes, your private creations, and saved community dishes—listed alphabetically A–Z.'
                    : 'Dishes shared by family members (A–Z). Save any recipe to add it to your personal cookbook.'}
                </p>
              </div>
            </div>

            {filterList(activeTab === 'cookbook' ? myCookbookRecipes : communityRecipes).length === 0 ? (
              <div className="bg-white rounded-2xl border border-borderWarm p-8 text-center">
                <div className="text-3xl mb-2">🍳</div>
                <h3 className="font-display text-lg font-bold text-espresso">No matching recipes found</h3>
                <p className="text-xs text-muted mt-1">Try clearing your search filter or create a new dish with the AI Sous-Chef!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filterList(activeTab === 'cookbook' ? myCookbookRecipes : communityRecipes).map(recipe => {
                  const restrictedMatches = findRestrictedMatches(recipe.ingredients, activeRestrictions);
                  const isAuthor = currentUser && recipe.authorId === currentUser.id;
                  const isSaved = currentUser && (currentUser.savedRecipeIds || savedMap[currentUser.id] || []).includes(recipe.id);

                  return (
                    <div
                      key={recipe.id}
                      onClick={() => handleOpenRecipe(recipe)}
                      className="group bg-white rounded-2xl border border-borderWarm overflow-hidden shadow-sm hover:shadow-md hover:border-terracotta/50 transition cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-44 bg-parchment overflow-hidden">
                          <img
                            src={recipe.image}
                            alt={recipe.title}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://placehold.co/800x450/F3ECE1/2C221E?text=Braise+%26+Bot';
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          <div className="absolute top-3 left-3 flex gap-1.5">
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-cream/95 text-espresso shadow-sm">
                              {recipe.category}
                            </span>
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-espresso/85 text-cream">
                              {recipe.isStarter ? '★ Starter' : `By ${recipe.authorName}`}
                            </span>
                          </div>

                          <button
                            onClick={(e) => handleOpenAICoach(e, recipe)}
                            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-terracotta text-white flex items-center justify-center shadow-md hover:bg-terracottaDark hover:scale-105 transition"
                            title="Open AI Sous-Chef"
                          >
                            ✨
                          </button>
                        </div>

                        <div className="p-4">
                          {restrictedMatches.length > 0 && (
                            <div className="mb-2.5 px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs flex items-center justify-between gap-2">
                              <span>
                                <strong>⚠️ Dietary Alert:</strong> Contains <em>{restrictedMatches.join(', ')}</em>
                              </span>
                              <button
                                onClick={(e) => handleOpenAICoach(e, recipe)}
                                className="underline font-bold whitespace-nowrap hover:text-red-950"
                              >
                                AI Swap
                              </button>
                            </div>
                          )}

                          <h3 className="font-display text-lg font-bold text-espresso group-hover:text-terracotta transition">
                            {recipe.title}
                          </h3>
                          <p className="text-xs text-muted mt-1 line-clamp-2">{recipe.notes}</p>
                          {recipe.tags && recipe.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2.5">
                              {recipe.tags.slice(0, 4).map(t => (
                                <span
                                  key={t}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedTag(t);
                                  }}
                                  className="px-2 py-0.5 rounded-md bg-parchment text-espresso/80 text-[10px] font-bold hover:bg-oliveLight hover:text-olive transition"
                                >
                                  #{t}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="px-4 py-3 bg-parchment/50 border-t border-borderWarm flex items-center justify-between text-xs text-muted">
                        <div className="flex items-center gap-3">
                          <span>⏱ {recipe.prepTime + recipe.cookTime}m</span>
                          <span>🍽 {recipe.baseServings} servings</span>
                        </div>

                        {isAuthor && !recipe.isStarter && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleCommunityShare(recipe.id);
                                }}
                                className={`px-2.5 py-1 rounded-lg font-semibold border inline-flex items-center gap-1 transition ${
                                  recipe.isCommunity
                                    ? 'bg-oliveLight text-olive border-olive/30'
                                    : 'bg-white text-muted border-borderWarm hover:text-espresso'
                                }`}
                              >
                                {recipe.isCommunity ? (
                                  <>
                                    <SharedClocheIcon />
                                    <span>Shared</span>
                                  </>
                                ) : (
                                  <>
                                    <PrivateLockIcon />
                                    <span>Private</span>
                                  </>
                                )}
                              </button>
                            )}

                        {activeTab === 'community' && !isAuthor && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSaveCommunityRecipe(recipe);
                            }}
                            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                              isSaved
                                ? 'bg-olive text-white'
                                : 'bg-terracotta text-white hover:bg-terracottaDark'
                            }`}
                          >
                            {isSaved ? '✓ Saved' : '+ Save to Mine'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* EVENTS TAB */}
        {activeTab === 'events' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-bold text-espresso">Event Meal Planner</h2>
                <p className="text-xs text-muted mt-0.5">
                  Combine multiple dishes into one guest-scaled shopping list, day-before prep guide, and reverse-scheduled timeline.
                </p>
              </div>
              <button
                onClick={() => (showEventBuilder ? setShowEventBuilder(false) : handleStartNewEvent())}
                className="px-4 py-2.5 rounded-xl bg-terracotta text-white text-xs font-bold shadow-sm hover:bg-terracottaDark transition"
              >
                {showEventBuilder ? '✕ Close Planner' : '+ Plan Event Meal'}
              </button>
            </div>

            {showEventBuilder && (
              <form onSubmit={handleSaveEvent} className="bg-white rounded-2xl border border-borderWarm p-5 shadow-sm space-y-4 animate-slide-up">
                <h3 className="font-display text-lg font-bold text-espresso">
                  {editingEventId ? 'Edit Event Meal' : 'Build New Event Meal'}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">Event / Dinner Name</label>
                    <input
                      required
                      type="text"
                      value={evtTitle}
                      onChange={e => setEvtTitle(e.target.value)}
                      placeholder="e.g., Sunday Family Fried Chicken Dinner"
                      className="w-full px-3 py-2 rounded-xl border border-borderWarm text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-muted mb-1">Day / Date</label>
                      <input
                        type="text"
                        value={evtDate}
                        onChange={e => setEvtDate(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl border border-borderWarm text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-muted mb-1">Serve Time</label>
                      <input
                        type="time"
                        value={evtTime}
                        onChange={e => setEvtTime(e.target.value)}
                        className="w-full px-2 py-2 rounded-xl border border-borderWarm text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-muted mb-1">Guests</label>
                      <input
                        type="number"
                        min="1"
                        value={evtGuests}
                        onChange={e => setEvtGuests(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl border border-borderWarm text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <label className="text-xs font-bold text-muted">
                      Select Courses from Cookbook ({evtRecipeIds.length} selected)
                    </label>
                    <div className="relative w-full sm:w-64">
                      <span className="absolute left-3 top-2 flex items-center justify-center pointer-events-none">
                        <SearchKitchenIcon />
                      </span>
                      <input
                        type="text"
                        value={evtSearchQuery}
                        onChange={e => setEvtSearchQuery(e.target.value)}
                        placeholder="Filter courses by name or tag..."
                        className="w-full pl-9 pr-7 py-1.5 rounded-xl border border-borderWarm bg-cream/50 text-xs focus:outline-none focus:border-terracotta"
                      />
                      {evtSearchQuery && (
                        <button
                          type="button"
                          onClick={() => setEvtSearchQuery('')}
                          className="absolute right-2 top-1.5 text-muted hover:text-espresso text-xs font-bold"
                          title="Clear search"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto p-1">
                    {myCookbookRecipes
                      .filter(r => {
                        const q = evtSearchQuery.toLowerCase().trim();
                        if (!q) return true;
                        return (
                          r.title.toLowerCase().includes(q) ||
                          r.category.toLowerCase().includes(q) ||
                          (r.tags && r.tags.some(t => t.toLowerCase().includes(q)))
                        );
                      })
                      .map(r => {
                        const checked = evtRecipeIds.includes(r.id);
                      return (
                        <div
                          key={r.id}
                          onClick={() => handleToggleRecipeInEvent(r.id)}
                          className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between gap-2 transition ${
                            checked
                              ? 'bg-oliveLight border-olive text-espresso font-semibold'
                              : 'bg-cream/50 border-borderWarm text-muted hover:text-espresso'
                          }`}
                        >
                          <div className="text-xs">
                            <div className="font-bold text-espresso">{r.title}</div>
                            <div className="text-[11px] opacity-80">{r.category} • Prep {r.prepTime}m + Cook {r.cookTime}m</div>
                          </div>
                          <input type="checkbox" checked={checked} onChange={() => {}} className="w-4 h-4 accent-olive" />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm hover:bg-terracotta transition"
                >
                  {editingEventId ? 'Save Updated Event Plan' : 'Generate Master Timeline & Shopping List'}
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {myEvents.map(ev => {
                const plan = buildEventMasterPlan(ev, recipes);
                return (
                  <div
                    key={ev.id}
                    onClick={() => {
                      setOpenEventId(ev.id);
                      setEventDetailTab('timeline');
                      setConfirmDeleteEventId(null);
                    }}
                    className="bg-white rounded-2xl border border-borderWarm p-5 shadow-sm hover:shadow-md hover:border-terracotta/50 transition cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-1 rounded-full bg-oliveLight text-olive text-[11px] font-bold">
                          📅 {ev.mealDate} • {formatClockMinutes(parseTimeToMinutes(ev.mealTime))}
                        </span>
                        <span className="text-xs font-bold text-espresso">👥 {ev.guests} Guests</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-espresso">{ev.title}</h3>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {plan.selectedRecipes.map(r => (
                          <span key={r.id} className="px-2.5 py-1 rounded-lg bg-parchment text-espresso text-[11px] font-semibold">
                            {r.title}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-borderWarm flex items-center justify-between text-xs font-bold text-terracotta">
                      <span>🛒 {plan.shoppingList.length} Shopping Items</span>
                      <span>Open Master Plan →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ADD / AI RECIPE TAB */}
        {activeTab === 'create' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-borderWarm p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-espresso">
                  {editingRecipeId ? 'Edit Recipe' : 'Add New Recipe'}
                </h2>
                <p className="text-xs text-muted">
                  {currentUser
                    ? `Saved privately to ${currentUser.name}’s account unless shared.`
                    : 'Sign in on the Profile tab first to save recipes to your account.'}
                </p>
              </div>
              {!editingRecipeId && (
                <div className="bg-parchment p-1 rounded-xl border border-borderWarm flex text-xs font-bold">
                  <button
                    onClick={() => setCreateMode('ai')}
                    className={`px-2.5 py-1.5 rounded-lg transition ${createMode === 'ai' ? 'bg-terracotta text-white' : 'text-muted'}`}
                  >
                    ✨ AI Chef
                  </button>
                  <button
                    onClick={() => setCreateMode('doc')}
                    className={`px-2.5 py-1.5 rounded-lg transition ${createMode === 'doc' ? 'bg-olive text-white' : 'text-muted'}`}
                  >
                    📄 Doc / Upload
                  </button>
                  <button
                    onClick={() => setCreateMode('manual')}
                    className={`px-2.5 py-1.5 rounded-lg transition ${createMode === 'manual' ? 'bg-espresso text-cream' : 'text-muted'}`}
                  >
                    ✍️ Manual
                  </button>
                </div>
              )}
            </div>

            {createMode === 'ai' && !editingRecipeId ? (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-oliveLight/70 border border-olive/20 text-xs text-espresso flex items-start gap-2">
                  <span className="mt-0.5 shrink-0">
                    <GuardrailShieldIcon size={16} />
                  </span>
                  <div>
                    <strong>Active Dietary Guardrails:</strong>{' '}
                  {activeRestrictions.length > 0
                    ? `AI Chef will strictly exclude: ${activeRestrictions.join(', ')}.`
                    : 'No dietary restrictions set in your profile.'}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    List ingredients you have on hand — or describe a dish
                  </label>
                  <textarea
                    rows="3"
                    value={aiPrompt}
                    onChange={e => setAiPrompt(e.target.value)}
                    placeholder="e.g., I have chicken thighs, rice, and frozen veggies. What can I make? — OR — Miso salmon rice bowl..."
                    className="w-full p-3 rounded-xl border border-borderWarm bg-cream/50 text-sm focus:outline-none focus:border-terracotta"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={aiCategory}
                    onChange={e => setAiCategory(e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-borderWarm bg-white text-sm font-medium"
                  >
                    <option>Mains</option>
                    <option>Sides</option>
                    <option>Baking</option>
                    <option>Breakfast</option>
                    <option>Sauces &amp; Rubs</option>
                    <option>Drinks &amp; Cocktails</option>
                  </select>
                  <button
                    onClick={handleGenerateWithAI}
                    disabled={isGenerating || !aiPrompt.trim()}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-terracotta text-white font-bold text-sm hover:bg-terracottaDark disabled:opacity-50 transition"
                  >
                    {isGenerating ? '✨ AI Sous-Chef is creating...' : '✨ Create Recipe from Ingredients'}
                  </button>
                </div>

                {isGenerating && (
                  <div className="p-6 rounded-2xl bg-parchment/85 border-2 border-terracotta/35 text-center space-y-2 animate-slide-up">
                    <div className="flex justify-center">
                      <BraiseBotMascot size={144} animated={true} cropped={false} uid="ai_chef" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-espresso">
                        Braise &amp; Bot is Warming Up &amp; Cooking...
                      </h4>
                      <p className="text-xs text-muted mt-0.5">
                        Stirring your ingredients, balancing flavors, and checking your dietary guardrails
                      </p>
                    </div>
                    <div className="w-48 mx-auto h-1.5 bg-borderWarm rounded-full overflow-hidden">
                      <div className="h-full bg-terracotta rounded-full w-2/3 animate-pulse"></div>
                    </div>
                  </div>
                )}
              </div>
            ) : createMode === 'doc' && !editingRecipeId ? (
              <div className="space-y-4">
                {isParsingDoc ? (
                  <div className="p-6 rounded-2xl bg-oliveLight/75 border-2 border-olive/35 text-center space-y-2.5 animate-slide-up">
                    <div className="flex justify-center">
                      <BraiseBotMascot size={150} animated={true} cropped={false} uid="doc_parse" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-lg text-espresso">
                        Braise &amp; Bot is Simmering Your Recipe...
                      </h4>
                      <p className="text-xs font-semibold text-olive mt-1">{parsingStageText}</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="p-4 rounded-2xl bg-oliveLight/70 border border-olive/25 space-y-2">
                      <h3 className="text-sm font-bold text-espresso">📄 Import from Google Docs or Word (.docx / .doc)</h3>
                      <p className="text-xs text-muted leading-relaxed">
                        In Google Docs, tap <strong>File → Download → Microsoft Word (.docx)</strong> and upload it below, or paste your recipe text directly.
                      </p>
                    </div>

                    <label className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-terracotta/50 bg-cream/60 hover:bg-parchment/60 cursor-pointer transition text-center">
                      <span className="text-3xl mb-1.5">📤</span>
                      <span className="text-sm font-bold text-espresso">
                        {docFileName ? `Selected: ${docFileName}` : 'Tap to Upload .docx, .doc, or .txt File'}
                      </span>
                      <input
                        type="file"
                        accept=".doc,.docx,.txt,.rtf"
                        onChange={handleDocFileUpload}
                        className="hidden"
                      />
                    </label>

                    <textarea
                      rows="5"
                      value={docRawText}
                      onChange={e => setDocRawText(e.target.value)}
                      placeholder="Or paste copied text from your Google Doc here..."
                      className="w-full p-3 rounded-xl border border-borderWarm bg-cream/40 text-xs focus:outline-none focus:border-olive"
                    />

                    <button
                      type="button"
                      onClick={() => parseDocumentWithAI(docRawText, docFileName || 'Pasted Google Doc')}
                      disabled={!docRawText.trim()}
                      className="w-full py-3 rounded-xl bg-olive text-white font-bold text-sm hover:opacity-90 disabled:opacity-50 transition"
                    >
                      ✨ Extract &amp; Create Recipe from Document
                    </button>
                  </>
                )}
              </div>
            ) : (
              <form onSubmit={handleSaveRecipeForm} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-muted mb-1">Recipe Title</label>
                    <input
                      required
                      type="text"
                      value={draftTitle}
                      onChange={e => setDraftTitle(e.target.value)}
                      placeholder="Grandma’s Sunday Pot Roast"
                      className="w-full px-3 py-2 rounded-xl border border-borderWarm text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">Category</label>
                    <select
                      value={draftCategory}
                      onChange={e => setDraftCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-borderWarm text-sm bg-white"
                    >
                      <option>Mains</option>
                      <option>Sides</option>
                      <option>Baking</option>
                      <option>Breakfast</option>
                      <option>Sauces &amp; Rubs</option>
                      <option>Drinks &amp; Cocktails</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted mb-1">Brief Meal Description</label>
                  <textarea
                    rows="2"
                    value={draftNotes}
                    onChange={e => setDraftNotes(e.target.value)}
                    placeholder="Write a quick 1–2 sentence overview of the dish, flavors, or serving tips..."
                    className="w-full px-3 py-2 rounded-xl border border-borderWarm text-xs leading-relaxed"
                  />
                </div>

                {/* Tags Editor */}
                <div className="p-3.5 rounded-2xl bg-parchment/60 border border-borderWarm space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-espresso">🏷️ Cuisine &amp; Prep Tags</label>
                    <span className="text-[11px] text-muted">Filter &amp; search later</span>
                  </div>

                  {draftTags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {draftTags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-olive text-white text-xs font-bold"
                        >
                          #{tag}
                          <button
                            type="button"
                            onClick={() => setDraftTags(draftTags.filter((_, i) => i !== idx))}
                            className="ml-0.5 text-white/80 hover:text-white font-bold"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={draftTagInput}
                      onChange={e => setDraftTagInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const clean = draftTagInput.trim().replace(/^#/, '');
                          if (clean && !draftTags.some(t => t.toLowerCase() === clean.toLowerCase())) {
                            setDraftTags([...draftTags, clean]);
                          }
                          setDraftTagInput('');
                        }
                      }}
                      placeholder="Type a tag (e.g. Japanese, Meal Prep)..."
                      className="flex-1 px-3 py-1.5 rounded-xl border border-borderWarm bg-white text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const clean = draftTagInput.trim().replace(/^#/, '');
                        if (clean && !draftTags.some(t => t.toLowerCase() === clean.toLowerCase())) {
                          setDraftTags([...draftTags, clean]);
                        }
                        setDraftTagInput('');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-espresso text-cream text-xs font-bold hover:bg-terracotta transition"
                    >
                      + Add
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {['Japanese', 'Meal Prep', 'Cajun', 'BBQ', 'Italian', 'Weeknight', 'One-Pot', 'Holiday'].map(preset => {
                      if (draftTags.some(t => t.toLowerCase() === preset.toLowerCase())) return null;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setDraftTags([...draftTags, preset])}
                          className="px-2 py-0.5 rounded-md bg-white border border-borderWarm text-[11px] font-semibold text-muted hover:text-espresso hover:border-olive transition"
                        >
                          + {preset}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">Base Servings</label>
                    <input
                      type="number"
                      min="1"
                      value={draftServings}
                      onChange={e => setDraftServings(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-borderWarm text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">Prep (mins)</label>
                    <input
                      type="number"
                      min="0"
                      value={draftPrep}
                      onChange={e => setDraftPrep(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-borderWarm text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">
                      Cook Time ({Math.floor((Number(draftCook) || 0) / 60)}h {(Number(draftCook) || 0) % 60}m)
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="relative flex items-center">
                        <input
                          type="number"
                          min="0"
                          placeholder="0"
                          value={Math.floor((Number(draftCook) || 0) / 60) || ''}
                          onChange={e => {
                            const hrs = Math.max(0, parseInt(e.target.value, 10) || 0);
                            const remMins = (Number(draftCook) || 0) % 60;
                            setDraftCook(hrs * 60 + remMins);
                          }}
                          className="w-full pl-2.5 pr-6 py-2 rounded-xl border border-borderWarm text-sm"
                        />
                        <span className="absolute right-2 text-[11px] font-bold text-muted pointer-events-none">hr</span>
                      </div>
                      <div className="relative flex items-center">
                        <input
                          type="number"
                          min="0"
                          max="59"
                          placeholder="0"
                          value={(Number(draftCook) || 0) % 60 || ''}
                          onChange={e => {
                            const hrs = Math.floor((Number(draftCook) || 0) / 60);
                            const mins = Math.max(0, parseInt(e.target.value, 10) || 0);
                            setDraftCook(hrs * 60 + mins);
                          }}
                          className="w-full pl-2.5 pr-6 py-2 rounded-xl border border-borderWarm text-sm"
                        />
                        <span className="absolute right-2 text-[11px] font-bold text-muted pointer-events-none">m</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {[
                        { label: '30m', mins: 30 },
                        { label: '1h', mins: 60 },
                        { label: '4h', mins: 240 },
                        { label: '8h', mins: 480 }
                      ].map(preset => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setDraftCook(preset.mins)}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition ${
                            Number(draftCook) === preset.mins
                              ? 'bg-terracotta text-white border-terracotta'
                              : 'bg-parchment/70 text-muted border-borderWarm hover:text-espresso'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted mb-1">Day-Before Advance Prep Tip</label>
                  <input
                    type="text"
                    value={draftAdvancePrep}
                    onChange={e => setDraftAdvancePrep(e.target.value)}
                    placeholder="e.g., Marinate meat or chop vegetables the night before..."
                    className="w-full px-3 py-2 rounded-xl border border-borderWarm text-xs"
                  />
                </div>

                {/* Dish Photo Uploader */}
                <div className="p-3.5 rounded-2xl bg-parchment/60 border border-borderWarm space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <label className="block text-xs font-bold text-espresso">📸 Food or Drink Photo</label>
                      <p className="text-[11px] text-muted">Stays attached if you share to the Community Board.</p>
                    </div>
                    <label className="px-3 py-2 rounded-xl bg-terracotta text-white text-xs font-bold cursor-pointer hover:bg-terracottaDark transition shrink-0">
                      {isUploadingPhoto ? 'Uploading...' : draftImage ? 'Change Photo' : '+ Upload Photo'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleDraftPhotoUpload}
                        disabled={isUploadingPhoto}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {draftImage && (
                    <div className="relative rounded-xl overflow-hidden border border-borderWarm bg-white">
                      <img src={draftImage} alt="Preview" className="w-full h-40 object-cover" />
                      <button
                        type="button"
                        onClick={() => setDraftImage('')}
                        className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-espresso/85 text-white text-[11px] font-bold hover:bg-red-600 transition"
                      >
                        Remove Photo
                      </button>
                    </div>
                  )}
                </div>

                {/* Ingredients */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-muted">Ingredients (US + Grams)</label>
                    <button
                      type="button"
                      onClick={() => setDraftIngredients([...draftIngredients, { name: '', usQty: 1, usUnit: 'cup', grams: 100 }])}
                      className="text-xs font-bold text-terracotta hover:underline"
                    >
                      + Add Ingredient
                    </button>
                  </div>
                  <div className="space-y-2">
                    {draftIngredients.map((ing, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-1.5">
                        <input
                          type="text"
                          placeholder="Ingredient name"
                          value={ing.name}
                          onChange={e => {
                            const copy = [...draftIngredients];
                            copy[idx].name = e.target.value;
                            setDraftIngredients(copy);
                          }}
                          className="col-span-5 px-2.5 py-1.5 rounded-lg border border-borderWarm text-xs"
                        />
                        <input
                          type="number"
                          step="any"
                          placeholder="Qty"
                          value={ing.usQty}
                          onChange={e => {
                            const copy = [...draftIngredients];
                            copy[idx].usQty = e.target.value;
                            setDraftIngredients(copy);
                          }}
                          className="col-span-2 px-2 py-1.5 rounded-lg border border-borderWarm text-xs"
                        />
                        <input
                          type="text"
                          placeholder="Unit"
                          value={ing.usUnit}
                          onChange={e => {
                            const copy = [...draftIngredients];
                            copy[idx].usUnit = e.target.value;
                            setDraftIngredients(copy);
                          }}
                          className="col-span-2 px-2 py-1.5 rounded-lg border border-borderWarm text-xs"
                        />
                        <div className="col-span-2 relative flex items-center">
                          <input
                            type="number"
                            step="any"
                            placeholder="0"
                            value={ing.grams}
                            onChange={e => {
                              const copy = [...draftIngredients];
                              copy[idx].grams = e.target.value;
                              setDraftIngredients(copy);
                            }}
                            className="w-full pl-2 pr-5 py-1.5 rounded-lg border border-borderWarm text-xs bg-oliveLight/40 font-medium"
                          />
                          <span className="absolute right-1.5 text-[11px] font-bold text-olive pointer-events-none">g</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDraftIngredients(draftIngredients.filter((_, i) => i !== idx))}
                          className="col-span-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 text-xs font-bold flex items-center justify-center"
                          title="Remove ingredient line"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Steps */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-muted">Instructions</label>
                    <button
                      type="button"
                      onClick={() => setDraftSteps([...draftSteps, ''])}
                      className="text-xs font-bold text-terracotta hover:underline"
                    >
                      + Add Step
                    </button>
                  </div>
                  <div className="space-y-2">
                    {draftSteps.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <textarea
                          rows="2"
                          placeholder={`Step ${idx + 1}...`}
                          value={step}
                          onChange={e => {
                            const copy = [...draftSteps];
                            copy[idx] = e.target.value;
                            setDraftSteps(copy);
                          }}
                          className="flex-1 px-3 py-1.5 rounded-lg border border-borderWarm text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => setDraftSteps(draftSteps.filter((_, i) => i !== idx))}
                          className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 text-xs font-bold shrink-0 flex items-center justify-center mt-0.5"
                          title="Remove step"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-parchment/70 border border-borderWarm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draftShareCommunity}
                    onChange={e => setDraftShareCommunity(e.target.checked)}
                    className="w-4 h-4 accent-olive"
                  />
                  <span className="text-xs font-semibold text-espresso">Share to Family Community Board</span>
                </label>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm hover:bg-terracotta transition"
                >
                  {editingRecipeId ? 'Save Updated Recipe' : 'Save to My Private Cookbook'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="max-w-xl mx-auto">
            <div className="bg-white rounded-3xl border border-borderWarm p-5 sm:p-6 shadow-sm space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-espresso">Cookbook Cloud Account</h2>
                <p className="text-xs text-muted mt-0.5">
                  {currentUser
                    ? 'Your recipes and dietary exclusions are private unless shared to the Community Board.'
                    : 'Sign in or create a private profile below.'}
                </p>
              </div>

              <div className="bg-parchment p-1 rounded-2xl border border-borderWarm grid grid-cols-2 gap-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setAccountSubTab('my_profile')}
                  className={`py-2.5 rounded-xl transition ${
                    accountSubTab === 'my_profile' ? 'bg-espresso text-cream shadow-sm' : 'text-muted hover:text-espresso'
                  }`}
                >
                  My Profile
                </button>
                <button
                  type="button"
                  onClick={() => setAccountSubTab('switch_recover')}
                  className={`py-2.5 rounded-xl transition ${
                    accountSubTab === 'switch_recover' ? 'bg-espresso text-cream shadow-sm' : 'text-muted hover:text-espresso'
                  }`}
                >
                  Switch / Recover
                </button>
              </div>

              {accountSubTab === 'my_profile' && (
                !currentUser ? (
                  <div className="p-6 rounded-2xl bg-cream/70 border border-borderWarm text-center space-y-3">
                    <div className="text-3xl">🔒</div>
                    <h3 className="font-display text-lg font-bold text-espresso">No Active Account Signed In</h3>
                    <button
                      type="button"
                      onClick={() => setAccountSubTab('switch_recover')}
                      className="px-4 py-2.5 rounded-xl bg-terracotta text-white text-xs font-bold hover:bg-terracottaDark"
                    >
                      Sign In or Create Profile →
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <form onSubmit={handleSaveProfileChanges} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Display Name</label>
                        <input
                          type="text"
                          value={editDisplayName}
                          onChange={e => setEditDisplayName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm font-medium"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-muted mb-1">Username</label>
                          <input
                            type="text"
                            value={editUsername}
                            onChange={e => setEditUsername(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-muted mb-1">4-Digit PIN</label>
                          <input
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={editPin}
                            onChange={e => setEditPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm font-medium tracking-widest"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">
                          Dietary Exclusions / Allergies (Auto-sent to AI Sous-Chef)
                        </label>
                        <textarea
                          rows="2"
                          value={editRestrictionsText}
                          onChange={e => setEditRestrictionsText(e.target.value)}
                          placeholder="Comma-separated: pork, kale, collard greens, green peas..."
                          className="w-full px-3.5 py-2 rounded-xl border border-borderWarm text-xs leading-relaxed"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm hover:bg-terracotta transition"
                      >
                        Save Profile
                      </button>
                    </form>

                    {isCurrentUserOwner ? (
                      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-xs font-bold text-amber-900">👑 APP OWNER VERIFIED</div>
                          <p className="text-[11px] text-amber-800 mt-0.5">You hold exclusive ownership of Braise &amp; Bot.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAdminPortalOpen(true)}
                          className="px-3.5 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold shadow-xs hover:bg-amber-600 whitespace-nowrap"
                        >
                          Open Admin Portal
                        </button>
                      </div>
                    ) : !hasExistingOwner ? (
                      <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-xs font-bold text-amber-900">👑 APP OWNERSHIP UNCLAIMED</div>
                          <p className="text-[11px] text-amber-800 mt-0.5">Claim ownership to unlock the Admin Portal.</p>
                        </div>
                        <button
                          type="button"
                          onClick={handleClaimOwnership}
                          className="px-3.5 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold shadow-xs hover:bg-amber-600 whitespace-nowrap"
                        >
                          👑 Claim Ownership
                        </button>
                      </div>
                    ) : null}

                    <div className="pt-2 border-t border-borderWarm">
                      <button
                        type="button"
                        onClick={handleSignOutToGuest}
                        className="w-full py-2.5 rounded-xl bg-parchment text-espresso font-bold text-xs hover:bg-borderWarm transition"
                      >
                        Sign Out (Return to Blank Guest Session)
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-red-50/70 border border-red-200 space-y-2.5">
                      <h4 className="text-xs font-bold text-red-900 uppercase tracking-wider">Danger Zone</h4>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={deleteAccountConfirmText}
                          onChange={e => setDeleteAccountConfirmText(e.target.value)}
                          placeholder="Type DELETE to confirm"
                          className="flex-1 px-3 py-2 rounded-xl border border-red-200 bg-white text-xs"
                        />
                        <button
                          type="button"
                          onClick={handleDeleteMyAccount}
                          className="px-3.5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 whitespace-nowrap"
                        >
                          Delete Account
                        </button>
                      </div>
                    </div>
                  </div>
                )
              )}

              {accountSubTab === 'switch_recover' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-1.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => { setAuthMode('signin'); setRecoveredResult(null); }}
                      className={`py-2 rounded-xl border transition ${
                        authMode === 'signin' ? 'bg-terracotta text-white border-terracotta' : 'bg-cream/60 text-muted border-borderWarm'
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode('register'); setRecoveredResult(null); }}
                      className={`py-2 rounded-xl border transition ${
                        authMode === 'register' ? 'bg-terracotta text-white border-terracotta' : 'bg-cream/60 text-muted border-borderWarm'
                      }`}
                    >
                      Create Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode('recover'); setRecoveredResult(null); }}
                      className={`py-2 rounded-xl border transition ${
                        authMode === 'recover' ? 'bg-terracotta text-white border-terracotta' : 'bg-cream/60 text-muted border-borderWarm'
                      }`}
                    >
                      🔑 Forgot?
                    </button>
                  </div>

                  {authMode === 'signin' && (
                    <form onSubmit={handleSwitchOrRecoverSignIn} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Username</label>
                        <input
                          required
                          type="text"
                          value={authUsername}
                          onChange={e => setAuthUsername(e.target.value)}
                          placeholder="e.g., chef_alex"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">4-Digit PIN</label>
                        <input
                          required
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={authPin}
                          onChange={e => setAuthPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="••••"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm tracking-widest"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm hover:bg-terracotta transition"
                      >
                        Sign In to Account
                      </button>
                    </form>
                  )}

                  {authMode === 'register' && (
                    <form onSubmit={handleRegisterNewProfile} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Display Name</label>
                        <input
                          required
                          type="text"
                          value={authDisplayName}
                          onChange={e => setAuthDisplayName(e.target.value)}
                          placeholder="e.g., Chef Alex"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-muted mb-1">Choose Username</label>
                          <input
                            required
                            type="text"
                            value={authUsername}
                            onChange={e => setAuthUsername(e.target.value)}
                            placeholder="chef_alex"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-muted mb-1">Choose 4-Digit PIN</label>
                          <input
                            required
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={authPin}
                            onChange={e => setAuthPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            placeholder="1234"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm tracking-widest"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-terracotta text-white font-bold text-sm hover:bg-terracottaDark transition"
                      >
                        Create Private Account
                      </button>
                    </form>
                  )}

                  {authMode === 'recover' && (
                    <form onSubmit={handleAccountRecovery} className="space-y-3.5">
                      <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                        <button
                          type="button"
                          onClick={() => { setRecoveryType('pin'); setRecIdentifier(''); setRecNewPin(''); setRecoveredResult(null); }}
                          className={`py-2 px-3 rounded-xl border transition ${
                            recoveryType === 'pin' ? 'bg-espresso text-cream border-espresso' : 'bg-white text-muted border-borderWarm'
                          }`}
                        >
                          Reset Forgotten PIN
                        </button>
                        <button
                          type="button"
                          onClick={() => { setRecoveryType('username'); setRecIdentifier(''); setRecNewPin(''); setRecoveredResult(null); }}
                          className={`py-2 px-3 rounded-xl border transition ${
                            recoveryType === 'username' ? 'bg-espresso text-cream border-espresso' : 'bg-white text-muted border-borderWarm'
                          }`}
                        >
                          Recover Username
                        </button>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Your Display Name</label>
                        <input
                          required
                          type="text"
                          value={recDisplayName}
                          onChange={e => setRecDisplayName(e.target.value)}
                          placeholder="Enter your Display Name"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm"
                        />
                      </div>

                      {recoveryType === 'pin' ? (
                        <>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-bold text-muted mb-1">Your Username</label>
                              <input
                                required
                                type="text"
                                value={recIdentifier}
                                onChange={e => setRecIdentifier(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-muted mb-1">New 4-Digit PIN</label>
                              <input
                                required
                                type="password"
                                inputMode="numeric"
                                maxLength={4}
                                value={recNewPin}
                                onChange={e => setRecNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm tracking-widest"
                              />
                            </div>
                          </div>
                          <button type="submit" className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm">
                            Reset PIN &amp; Sign In
                          </button>
                        </>
                      ) : (
                        <>
                          <div>
                            <label className="block text-xs font-bold text-muted mb-1">Your 4-Digit PIN</label>
                            <input
                              required
                              type="password"
                              inputMode="numeric"
                              maxLength={4}
                              value={recIdentifier}
                              onChange={e => setRecIdentifier(e.target.value.replace(/\D/g, '').slice(0, 4))}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm tracking-widest"
                            />
                          </div>
                          <button type="submit" className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm">
                            Find My Username
                          </button>
                          {recoveredResult && (
                            <div className="p-3.5 rounded-2xl bg-oliveLight border border-olive/30 flex items-center justify-between">
                              <div className="text-xs font-bold text-espresso">
                                Username: <span className="text-olive">@{recoveredResult.username}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setCurrentUserId(recoveredResult.id)}
                                className="px-3.5 py-2 rounded-xl bg-olive text-white text-xs font-bold"
                              >
                                Sign In →
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* OWNER ADMIN PORTAL MODAL */}
      {adminPortalOpen && isCurrentUserOwner && (
            <div
              onClick={() => {
                setAdminPortalOpen(false);
                setAdminResetUserId(null);
              }}
              className="fixed inset-0 z-50 bg-espresso/75 backdrop-blur-xs flex items-center justify-center p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-cream rounded-3xl border border-borderWarm shadow-2xl overflow-hidden animate-slide-up"
              >
            <div className="px-5 py-4 bg-espresso text-cream flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">👑</span>
                <div>
                  <h3 className="font-display font-bold text-lg leading-tight">Chef / Admin Portal</h3>
                  <p className="text-xs text-cream/75">Owner Governance • User Roles &amp; Login Recovery</p>
                </div>
              </div>
              <button
                onClick={() => { setAdminPortalOpen(false); setAdminResetUserId(null); }}
                className="w-8 h-8 rounded-full bg-white/15 text-cream font-bold hover:bg-white/25"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4">
              {users.map(u => {
                const isResettingThisUser = adminResetUserId === u.id;
                return (
                  <div key={u.id} className="p-3.5 rounded-2xl bg-white border border-borderWarm space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-base">{u.avatar}</span>
                          <span className="text-sm font-bold text-espresso">{u.name}</span>
                          {u.isOwner && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold">👑 OWNER</span>
                          )}
                        </div>
                        <div className="text-xs text-muted mt-0.5">@{u.username}</div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (isResettingThisUser) setAdminResetUserId(null);
                            else {
                              setAdminResetUserId(u.id);
                              setAdminResetUsername(u.username || '');
                              setAdminResetPin(u.pin || '');
                              setAdminDeleteConfirmId(null);
                            }
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-parchment text-espresso border border-borderWarm text-[11px] font-bold"
                        >
                          🔑 Reset Login
                        </button>

                        {!u.isOwner && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleToggleUserAdmin(u.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-white text-espresso border border-borderWarm text-[11px] font-bold"
                            >
                              {u.isAdmin ? 'Demote Admin' : 'Make Admin'}
                            </button>
                            {adminDeleteConfirmId !== u.id ? (
                              <button
                                type="button"
                                onClick={() => setAdminDeleteConfirmId(u.id)}
                                className="px-2.5 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-[11px] font-bold"
                              >
                                Delete
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleOwnerDeleteUserAccount(u.id)}
                                className="px-2.5 py-1.5 rounded-xl bg-red-600 text-white text-[11px] font-bold"
                              >
                                Confirm
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {isResettingThisUser && (
                      <form onSubmit={handleOwnerResetUserLogin} className="p-3 rounded-xl bg-parchment/80 border border-borderWarm space-y-2.5">
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            required
                            type="text"
                            value={adminResetUsername}
                            onChange={e => setAdminResetUsername(e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-borderWarm bg-white text-xs"
                          />
                          <input
                            required
                            type="text"
                            inputMode="numeric"
                            maxLength={4}
                            value={adminResetPin}
                            onChange={e => setAdminResetPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-borderWarm bg-white text-xs font-bold tracking-widest"
                          />
                        </div>
                        <button type="submit" className="w-full py-2 rounded-lg bg-olive text-white text-xs font-bold">
                          Save New Username &amp; PIN
                        </button>
                      </form>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* RECIPE DETAIL MODAL */}
      {openRecipe && (
        <div
          onClick={() => setOpenRecipeId(null)}
          className="fixed inset-0 z-40 bg-espresso/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleRecipeTouchStart}
            onTouchMove={handleRecipeTouchMove}
            onTouchEnd={handleRecipeTouchEnd}
            style={{
              transform: recipeSwipeOffset > 0 ? `translateY(${recipeSwipeOffset}px)` : undefined,
              opacity: recipeSwipeOffset > 0 ? Math.max(0.55, 1 - recipeSwipeOffset / 260) : undefined,
              transition: recipeSwipeOffset === 0 ? 'transform 0.2s ease, opacity 0.2s ease' : 'none'
            }}
            className={`w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl animate-slide-up ${
              cookMode ? 'bg-espresso text-cream' : 'bg-cream text-espresso'
            }`}
          >
            <div className="pt-2 pb-0.5 flex justify-center sm:hidden">
              <div className={`w-10 h-1 rounded-full ${cookMode ? 'bg-white/30' : 'bg-espresso/20'}`}></div>
            </div>

            <div className={`sticky top-0 z-10 px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${
              cookMode ? 'bg-espresso border-white/15' : 'bg-cream/95 border-borderWarm'
            }`}>
              <button
                onClick={() => setOpenRecipeId(null)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold border border-current/20 hover:opacity-80"
              >
                ← Back
              </button>

              <div className="flex flex-wrap items-center gap-1.5">
                {(() => {
                  const canDirectEdit = currentUser && openRecipe.authorId === currentUser.id && !openRecipe.isStarter;
                  const canDelete = (currentUser && openRecipe.authorId === currentUser.id && !openRecipe.isStarter) || isCurrentUserOwner;
                  return (
                    <>
                      {currentUser && (
                        <button
                          onClick={() => handleStartEditRecipe(openRecipe)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                            cookMode ? 'border-white/20 text-cream' : 'bg-white border-borderWarm text-espresso hover:border-terracotta'
                          }`}
                        >
                          {canDirectEdit ? '✏️ Edit' : '✏️ Customize Copy'}
                        </button>
                      )}

                      {canDelete && (
                        confirmDeleteRecipeId !== openRecipe.id ? (
                          <button
                            onClick={() => setConfirmDeleteRecipeId(openRecipe.id)}
                            className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold hover:bg-red-100"
                          >
                            🗑️ Delete
                          </button>
                        ) : (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleDeleteRecipe(openRecipe.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-red-600 text-white text-xs font-bold"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setConfirmDeleteRecipeId(null)}
                              className="px-2 py-1.5 rounded-xl bg-parchment text-espresso text-xs font-bold"
                            >
                              Cancel
                            </button>
                          </div>
                        )
                      )}
                    </>
                  );
                })()}

                <button
                  onClick={(e) => handleOpenAICoach(e, openRecipe)}
                  className="px-3 py-1.5 rounded-xl bg-terracotta text-white text-xs font-bold flex items-center gap-1 shadow-sm hover:bg-terracottaDark"
                >
                  ✨ AI Coach
                </button>

                <button
                  onClick={() => setCookMode(!cookMode)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    cookMode ? 'bg-olive text-white' : 'bg-parchment text-espresso border border-borderWarm'
                  }`}
                >
                  {cookMode ? 'Wake-Lock ON' : 'Cook Mode'}
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              {!cookMode && (
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={openRecipe.image}
                    alt={openRecipe.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x450/F3ECE1/2C221E?text=Braise+%26+Bot';
                    }}
                    className="w-full h-52 object-cover"
                  />
                  {currentUser && (
                    <label className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-espresso/85 text-cream text-xs font-bold shadow-md cursor-pointer hover:bg-terracotta transition flex items-center gap-1.5">
                      <span>Photo:</span>
                      <span>
                        {(openRecipe.authorId === currentUser.id && !openRecipe.isStarter) ||
                        (openRecipe.isStarter && isCurrentUserOwner)
                          ? 'Change Photo'
                          : 'Use My Photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleDirectRecipePhotoUpdate(e, openRecipe)}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              )}

              <div>
                <h2 className={`font-display font-bold leading-tight ${cookMode ? 'text-3xl' : 'text-2xl'}`}>
                  {openRecipe.title}
                </h2>
                <p className={`text-xs mt-1 ${cookMode ? 'text-cream/70' : 'text-muted'}`}>
                  {openRecipe.isStarter ? 'Family Starter Recipe' : `Added by ${openRecipe.authorName}`} • Prep {openRecipe.prepTime}m • Cook {openRecipe.cookTime}m
                </p>
                {openRecipe.notes && (
                  <p className={`text-sm mt-2.5 leading-relaxed ${cookMode ? 'text-cream/90' : 'text-espresso/85'}`}>
                    {openRecipe.notes}
                  </p>
                )}
                {openRecipe.tags && openRecipe.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {openRecipe.tags.map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setSelectedTag(t);
                          setOpenRecipeId(null);
                        }}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition ${
                          cookMode ? 'bg-white/15 text-cream' : 'bg-oliveLight text-olive hover:bg-olive hover:text-white'
                        }`}
                      >
                        #{t}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className={`p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                cookMode ? 'bg-white/10 border-white/15' : 'bg-white border-borderWarm'
              }`}>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider opacity-75">Servings</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCustomServings(Math.max(1, (customServings || openRecipe.baseServings) - 1))}
                      className="w-8 h-8 rounded-lg bg-terracotta text-white font-bold text-base flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-bold text-base">
                      {customServings || openRecipe.baseServings}
                    </span>
                    <button
                      onClick={() => setCustomServings((customServings || openRecipe.baseServings) + 1)}
                      className="w-8 h-8 rounded-lg bg-terracotta text-white font-bold text-base flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className={`p-1 rounded-xl border flex text-xs font-bold ${
                  cookMode ? 'bg-white/10 border-white/15' : 'bg-parchment border-borderWarm'
                }`}>
                  <button
                    onClick={() => setUnitSystem('us')}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      unitSystem === 'us' ? 'bg-terracotta text-white shadow-sm' : 'text-muted'
                    }`}
                  >
                    US Std
                  </button>
                  <button
                    onClick={() => setUnitSystem('grams')}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      unitSystem === 'grams' ? 'bg-olive text-white shadow-sm' : 'text-muted'
                    }`}
                  >
                    Grams (g)
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold mb-3">Ingredients</h3>
                <ul className="space-y-2">
                  {openRecipe.ingredients.map((ing, idx) => {
                    const ratio = (customServings || openRecipe.baseServings) / openRecipe.baseServings;
                    const scaledUs = formatNumber(ing.usQty * ratio);
                    const scaledGrams = Math.round(ing.grams * ratio);
                    const isChecked = !!checkedIngredients[idx];
                    const isRestricted = findRestrictedMatches([ing], activeRestrictions).length > 0;

                    return (
                      <li
                        key={idx}
                        onClick={() => setCheckedIngredients(prev => ({ ...prev, [idx]: !prev[idx] }))}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition ${
                          cookMode
                            ? isChecked ? 'bg-white/5 border-white/10 opacity-45 line-through text-lg' : 'bg-white/10 border-white/15 text-lg'
                            : isChecked ? 'bg-parchment/40 border-borderWarm opacity-50 line-through text-sm' : 'bg-white border-borderWarm text-sm'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input type="checkbox" checked={isChecked} onChange={() => {}} className="w-4 h-4 accent-olive" />
                          <span className={isRestricted ? 'text-red-500 font-bold' : ''}>
                            {ing.name} {isRestricted && '⚠️'}
                          </span>
                        </div>
                        <span className={`font-bold whitespace-nowrap px-2.5 py-0.5 rounded-lg ${
                          unitSystem === 'grams'
                            ? 'bg-oliveLight text-olive'
                            : cookMode ? 'bg-white/15 text-cream' : 'bg-parchment text-espresso'
                        }`}>
                          {unitSystem === 'grams' ? `${scaledGrams} g` : `${scaledUs} ${ing.usUnit}`}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold mb-3">Instructions</h3>
                <ol className="space-y-3">
                  {openRecipe.steps.map((step, idx) => {
                    const isDone = !!checkedSteps[idx];
                    return (
                      <li
                        key={idx}
                        onClick={() => setCheckedSteps(prev => ({ ...prev, [idx]: !prev[idx] }))}
                        className={`p-4 rounded-2xl border flex gap-3.5 cursor-pointer transition ${
                          cookMode
                            ? isDone ? 'bg-white/5 border-white/10 opacity-45 line-through text-xl leading-relaxed' : 'bg-white/10 border-white/20 text-xl leading-relaxed'
                            : isDone ? 'bg-parchment/40 border-borderWarm opacity-50 line-through text-sm' : 'bg-white border-borderWarm text-sm leading-relaxed'
                        }`}
                      >
                        <span className="w-7 h-7 rounded-full bg-terracotta text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EVENT MEAL PLANNER MODAL */}
      {openEvent && (() => {
        const plan = buildEventMasterPlan(openEvent, recipes);
        return (
          <div
            onClick={() => setOpenEventId(null)}
            className="fixed inset-0 z-40 bg-espresso/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-cream text-espresso shadow-2xl animate-slide-up"
            >
              <div className="sticky top-0 z-10 px-4 py-3.5 bg-cream/95 border-b border-borderWarm flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => setOpenEventId(null)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold border border-borderWarm bg-white"
                >
                  ← Events
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleStartEditEvent(openEvent)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-borderWarm text-xs font-bold"
                  >
                    ✏️ Edit
                  </button>
                  {confirmDeleteEventId !== openEvent.id ? (
                    <button
                      onClick={() => setConfirmDeleteEventId(openEvent.id)}
                      className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold"
                    >
                      🗑️ Delete
                    </button>
                  ) : (
                    <button
                      onClick={() => handleDeleteEvent(openEvent.id)}
                      className="px-2.5 py-1.5 rounded-xl bg-red-600 text-white text-xs font-bold"
                    >
                      Confirm
                    </button>
                  )}
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div>
                  <span className="px-2.5 py-1 rounded-full bg-oliveLight text-olive text-xs font-bold">
                    {openEvent.mealDate} • Dinner at {formatClockMinutes(parseTimeToMinutes(openEvent.mealTime))} • {openEvent.guests} Guests
                  </span>
                  <h2 className="font-display text-2xl font-bold text-espresso mt-2">{openEvent.title}</h2>
                </div>

                <div className="bg-parchment p-1 rounded-2xl border border-borderWarm grid grid-cols-3 gap-1 text-xs font-bold">
                  <button
                    onClick={() => setEventDetailTab('timeline')}
                    className={`py-2.5 rounded-xl transition ${eventDetailTab === 'timeline' ? 'bg-terracotta text-white' : 'text-muted'}`}
                  >
                    ⏱ Day-Of Timeline
                  </button>
                  <button
                    onClick={() => setEventDetailTab('prep')}
                    className={`py-2.5 rounded-xl transition ${eventDetailTab === 'prep' ? 'bg-olive text-white' : 'text-muted'}`}
                  >
                    📋 Day-Before Prep
                  </button>
                  <button
                    onClick={() => setEventDetailTab('shopping')}
                    className={`py-2.5 rounded-xl transition ${eventDetailTab === 'shopping' ? 'bg-espresso text-cream' : 'text-muted'}`}
                  >
                    🛒 Shopping ({plan.shoppingList.length})
                  </button>
                </div>

                {eventDetailTab === 'timeline' && (
                  <div className="space-y-3">
                    {plan.timelineItems.map((step, idx) => {
                      const key = `${openEvent.id}_t_${idx}`;
                      const done = !!checkedEventSteps[key];
                      return (
                        <div
                          key={idx}
                          onClick={() => setCheckedEventSteps(prev => ({ ...prev, [key]: !prev[key] }))}
                          className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition ${
                            done ? 'bg-parchment/40 border-borderWarm opacity-50 line-through' : 'bg-white border-borderWarm'
                          }`}
                        >
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap ${
                            step.phase === 'Serve'
                              ? 'bg-olive text-white'
                              : step.phase === 'Cook'
                              ? 'bg-terracotta text-white'
                              : 'bg-parchment text-espresso'
                          }`}>
                            {step.timeLabel}
                          </span>
                          <div className="text-xs">
                            <div className="font-bold text-espresso">{step.dish} ({step.phase})</div>
                            <div className="text-muted mt-0.5 leading-relaxed">{step.detail}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {eventDetailTab === 'prep' && (
                  <div className="space-y-3">
                    {plan.dayBeforeTasks.map((item, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-white border border-borderWarm space-y-1">
                        <div className="text-xs font-bold text-olive">✓ {item.dish}</div>
                        <p className="text-xs text-espresso leading-relaxed">{item.hint}</p>
                      </div>
                    ))}
                  </div>
                )}

                {eventDetailTab === 'shopping' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="bg-parchment p-1 rounded-xl border border-borderWarm flex text-xs font-bold">
                        <button
                          onClick={() => setUnitSystem('us')}
                          className={`px-2.5 py-1 rounded-lg ${unitSystem === 'us' ? 'bg-terracotta text-white' : 'text-muted'}`}
                        >
                          US Std
                        </button>
                        <button
                          onClick={() => setUnitSystem('grams')}
                          className={`px-2.5 py-1 rounded-lg ${unitSystem === 'grams' ? 'bg-olive text-white' : 'text-muted'}`}
                        >
                          Grams (g)
                        </button>
                      </div>
                      <button
                        onClick={() => {
                          const lines = plan.shoppingList.map(item => {
                            const qty = unitSystem === 'grams'
                              ? `${Math.round(item.grams)}g`
                              : `${formatNumber(item.usQty)} ${item.usUnit}`;
                            return `• ${qty} ${item.name}`;
                          });
                          handleCopyText(`${openEvent.title} (${openEvent.guests} guests)\n\n${lines.join('\n')}`, 'Master Grocery List');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-espresso text-cream text-xs font-bold hover:bg-terracotta"
                      >
                        📋 Copy Grocery List
                      </button>
                    </div>

                    <ul className="space-y-2">
                      {plan.shoppingList.map((item, idx) => {
                        const key = `${openEvent.id}_s_${idx}`;
                        const checked = !!checkedEventShopping[key];
                        return (
                          <li
                            key={idx}
                            onClick={() => setCheckedEventShopping(prev => ({ ...prev, [key]: !prev[key] }))}
                            className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer text-xs ${
                              checked ? 'bg-parchment/40 border-borderWarm opacity-50 line-through' : 'bg-white border-borderWarm'
                            }`}
                          >
                            <div>
                              <div className="font-bold text-espresso">{item.name}</div>
                              <div className="text-[11px] text-muted">For: {item.dishes.join(', ')}</div>
                            </div>
                            <span className="px-2.5 py-1 rounded-lg bg-parchment font-bold text-espresso whitespace-nowrap">
                              {unitSystem === 'grams' ? `${Math.round(item.grams)} g` : `${formatNumber(item.usQty)} ${item.usUnit}`}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* AI SOUS-CHEF MODAL */}
      {aiCoachRecipe && (
            <div
              onClick={() => setAiCoachRecipeId(null)}
              className="fixed inset-0 z-50 bg-espresso/70 backdrop-blur-xs flex items-center justify-center p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-cream rounded-3xl border border-borderWarm shadow-2xl overflow-hidden animate-slide-up"
              >
            <div className="px-5 py-4 bg-terracotta text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">✨</span>
                <div>
                  <h3 className="font-display font-bold text-lg leading-tight">AI Sous-Chef</h3>
                  <p className="text-xs text-white/85">Modifying: {aiCoachRecipe.title}</p>
                </div>
              </div>
              <button
                onClick={() => setAiCoachRecipeId(null)}
                className="w-8 h-8 rounded-full bg-white/20 text-white font-bold hover:bg-white/30"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => handleRunAICoach('Fix restricted ingredients for my profile')}
                  className="px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-semibold hover:bg-red-100"
                >
                  Swap restricted ingredients
                </button>
                <button
                  onClick={() => handleRunAICoach("I don't have an ingredient, what can I use instead?")}
                  className="px-3 py-1.5 rounded-full bg-white border border-borderWarm text-espresso text-xs font-semibold"
                >
                  Pantry substitute
                </button>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiCoachInput}
                  onChange={e => setAiCoachInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleRunAICoach();
                    }
                  }}
                  placeholder="Ask for any swap (e.g., 'I'm out of buttermilk' or 'Make it dairy-free')..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-borderWarm bg-white text-xs"
                />
                <button
                  onClick={() => handleRunAICoach()}
                  disabled={isCoaching || !aiCoachInput.trim()}
                  className="px-4 py-2.5 rounded-xl bg-espresso text-cream text-xs font-bold disabled:opacity-50"
                >
                  {isCoaching ? 'Thinking...' : 'Ask'}
                </button>
              </div>

              {isCoaching && (
                <div className="p-4 rounded-2xl bg-parchment/80 border border-terracotta/30 flex items-center gap-3 animate-slide-up">
                  <BraiseBotMascot size={54} animated={true} cropped={true} uid="coach_loading" />
                  <div className="text-xs">
                    <div className="font-bold text-espresso">Braise &amp; Bot is thinking...</div>
                    <div className="text-muted mt-0.5">Checking ingredients, ratios, and your dietary guardrails</div>
                  </div>
                </div>
              )}

              {!isCoaching && aiCoachResponse && (
                <div className="p-4 rounded-2xl bg-white border border-borderWarm space-y-3">
                  <p className="text-xs text-espresso leading-relaxed">{aiCoachResponse.summary}</p>
                  {aiCoachResponse.swaps && aiCoachResponse.swaps.map((swap, i) => (
                    <div key={i} className="p-3 rounded-xl bg-oliveLight/60 border border-olive/25 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold text-espresso">Swap → {swap.replacementName}</div>
                        <div className="text-[11px] text-muted mt-0.5">{swap.reason}</div>
                      </div>
                      <button
                        onClick={() => handleApplyAISwap(swap)}
                        className="px-3 py-1.5 rounded-lg bg-olive text-white text-xs font-bold whitespace-nowrap"
                      >
                        Apply Swap
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ALL TAGS DIRECTORY MODAL */}
      {tagManagerOpen && (
        <div
          onClick={() => {
            setTagManagerOpen(false);
            setConfirmDeleteTagName(null);
          }}
          className="fixed inset-0 z-50 bg-espresso/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-cream rounded-3xl border border-borderWarm shadow-2xl p-5 sm:p-6 space-y-4 animate-slide-up"
          >
            <div className="flex items-center justify-between border-b border-borderWarm pb-3">
              <div>
                <h3 className="font-display font-bold text-lg text-espresso">🏷️ All Cuisine &amp; Prep Tags (A–Z)</h3>
                <p className="text-xs text-muted">Tap any tag to filter, or delete a tag from your recipes.</p>
              </div>
              <button
                onClick={() => setTagManagerOpen(false)}
                className="w-8 h-8 rounded-full bg-parchment text-espresso font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {allTagsDirectory.map(item => {
                const isActive = selectedTag.toLowerCase() === item.name.toLowerCase();
                const isConfirming = confirmDeleteTagName === item.name;
                return (
                  <div
                    key={item.name}
                    className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 ${
                      isActive ? 'bg-oliveLight border-olive' : 'bg-white border-borderWarm'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => { setSelectedTag(item.name); setTagManagerOpen(false); }}
                      className="flex-1 min-w-0 text-left flex items-center justify-between gap-2 pr-1"
                    >
                      <span className="text-xs font-bold text-espresso truncate" title={`#${item.name}`}>
                        #{item.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-parchment text-muted text-[10px] font-bold shrink-0">
                        {item.count}
                      </span>
                    </button>

                    {!isConfirming ? (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteTagName(item.name)}
                        className="w-7 h-7 rounded-lg bg-parchment/80 hover:bg-terracotta/15 border border-borderWarm flex items-center justify-center shrink-0 transition"
                        title={`Delete #${item.name}`}
                      >
                        <TrashCanIcon size={14} />
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleDeleteTagGlobally(item.name)}
                          className="px-2 py-1 rounded-lg bg-red-600 text-white text-[10px] font-bold"
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteTagName(null)}
                          className="px-1.5 py-1 rounded-lg bg-parchment text-espresso text-[10px] font-bold"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION (Custom Warm Kitchen SVG Icons) */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-borderWarm">
        <div className="max-w-4xl mx-auto px-1 py-2 grid grid-cols-5 gap-0.5">
          <button
            onClick={() => setActiveTab('cookbook')}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-bold transition ${
              activeTab === 'cookbook' ? 'text-terracotta bg-terracotta/10' : 'text-muted hover:text-espresso'
            }`}
          >
            <CookbookNavIcon active={activeTab === 'cookbook'} />
            <span>Cookbook</span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-bold transition ${
              activeTab === 'events' ? 'text-terracotta bg-terracotta/10' : 'text-muted hover:text-espresso'
            }`}
          >
            <EventsNavIcon active={activeTab === 'events'} />
            <span>Events</span>
          </button>

          <button
            onClick={() => setActiveTab('community')}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-bold transition ${
              activeTab === 'community' ? 'text-terracotta bg-terracotta/10' : 'text-muted hover:text-espresso'
            }`}
          >
            <CommunityNavIcon active={activeTab === 'community'} />
            <span>Community</span>
          </button>

          <button
            onClick={() => {
              resetRecipeForm();
              setActiveTab('create');
            }}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-bold transition ${
              activeTab === 'create' ? 'text-terracotta bg-terracotta/10' : 'text-muted hover:text-espresso'
            }`}
          >
            <AddAiNavIcon active={activeTab === 'create'} />
            <span>+ Add / AI</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-bold transition ${
              activeTab === 'profile' ? 'text-terracotta bg-terracotta/10' : 'text-muted hover:text-espresso'
            }`}
          >
            <ProfileNavIcon active={activeTab === 'profile'} />
            <span>Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
} from 'firebase/firestore';

// --- SAFE FIREBASE INITIALIZATION (Works in Vercel PWA & Canvas Preview) ---
let db = null;
let isFirebaseConfigured = false;
try {
  const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : {};
  const firebaseConfig = {
    apiKey: env.VITE_FIREBASE_API_KEY || '',
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || '',
    projectId: env.VITE_FIREBASE_PROJECT_ID || '',
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: env.VITE_FIREBASE_APP_ID || ''
  };
  if (firebaseConfig.apiKey && firebaseConfig.projectId) {
    const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    db = getFirestore(app);
    isFirebaseConfigured = true;
  }
} catch (err) {
  isFirebaseConfigured = false;
}

// --- INLINED BRAISE & BOT MASCOT COMPONENT ---
function BraiseBotMascot({
  size = 120,
  animated = true,
  cropped = false,
  uid = 'main'
}) {
  const viewBox = cropped ? '64 66 192 192' : '18 32 284 275';
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={size}
      height={size}
      role="img"
      aria-label="Braise & Bot Mascot"
      className="select-none overflow-visible"
    >
      <defs>
        <linearGradient id={`potBodyGrad_${uid}`} x1="20%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#E06D44" />
          <stop offset="45%" stopColor="#C85A32" />
          <stop offset="100%" stopColor="#963B1B" />
        </linearGradient>

        <linearGradient id={`lidGrad_${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#E5774F" />
          <stop offset="55%" stopColor="#C85A32" />
          <stop offset="100%" stopColor="#9E3F1E" />
        </linearGradient>

        <linearGradient id={`brassGrad_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2D184" />
          <stop offset="50%" stopColor="#C99A45" />
          <stop offset="100%" stopColor="#8A6222" />
        </linearGradient>

        <linearGradient id={`woodGrad_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4A778" />
          <stop offset="55%" stopColor="#B6895B" />
          <stop offset="100%" stopColor="#875E38" />
        </linearGradient>

        <linearGradient id={`screenGrad_${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A201D" />
          <stop offset="100%" stopColor="#1A1311" />
        </linearGradient>

        <radialGradient id={`ledAmber_${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF2CC" />
          <stop offset="60%" stopColor="#F4A259" />
          <stop offset="100%" stopColor="#E07A2E" />
        </radialGradient>

        <radialGradient id={`cheekBlush_${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E85D3F" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#E85D3F" stopOpacity="0" />
        </radialGradient>

        <filter id={`ledGlow_${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <pattern
          id={`gingham_${uid}`}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(15)"
        >
          <rect width="10" height="10" fill="#FAF6F0" />
          <rect width="5" height="10" fill="#6F826A" fillOpacity="0.45" />
          <rect width="10" height="5" fill="#6F826A" fillOpacity="0.45" />
        </pattern>
      </defs>

      {!cropped && (
        <ellipse cx="160" cy="296" rx="78" ry="11" fill="#2C221E" opacity="0.16" />
      )}

      {/* Rising Steam Wisps */}
      <g fill="none" stroke="#C85A32" strokeWidth="4" strokeLinecap="round">
        <path
          className={animated ? 'bot-steam-1' : ''}
          d="M196 86 C 190 70, 208 60, 200 44"
          opacity="0.65"
        />
        <path
          className={animated ? 'bot-steam-2' : ''}
          d="M214 92 C 222 76, 208 64, 218 48"
          strokeWidth="3.2"
          opacity="0.45"
        />
      </g>

      <g className={animated ? 'bot-body-warm' : ''}>
        {!cropped && (
          <g>
            <rect x="122" y="254" width="12" height="14" rx="4" fill={`url(#brassGrad_${uid})`} />
            <rect x="118" y="264" width="20" height="14" rx="6" fill="#2C221E" />
            <rect x="186" y="254" width="12" height="14" rx="4" fill={`url(#brassGrad_${uid})`} />
            <rect x="182" y="264" width="20" height="14" rx="6" fill="#2C221E" />
          </g>
        )}

        {!cropped && (
          <g>
            <path d="M104 246 L124 246 L122 268 L106 268 Z" fill={`url(#brassGrad_${uid})`} />
            <rect x="101" y="266" width="26" height="22" rx="9" fill="#2C221E" />
            <circle cx="114" cy="277" r="4" fill="#6E615A" />

            <path d="M196 246 L216 246 L214 268 L198 268 Z" fill={`url(#brassGrad_${uid})`} />
            <rect x="193" y="266" width="26" height="22" rx="9" fill="#2C221E" />
            <circle cx="206" cy="277" r="4" fill="#6E615A" />
          </g>
        )}

        {!cropped && (
          <g className={animated ? 'bot-spoon-stir' : ''}>
            <circle cx="78" cy="184" r="11" fill={`url(#brassGrad_${uid})`} />
            <path d="M74 186 Q 52 194 46 176" fill="none" stroke="#FAF6F0" strokeWidth="14" strokeLinecap="round" />
            <path d="M74 186 Q 52 194 46 176" fill="none" stroke="#D8CFC2" strokeWidth="14" strokeLinecap="round" opacity="0.35" />
            <circle cx="56" cy="188" r="6" fill={`url(#brassGrad_${uid})`} />

            <g transform="rotate(-14 44 150)">
              <rect x="41" y="118" width="7" height="92" rx="3.5" fill={`url(#woodGrad_${uid})`} />
              <ellipse cx="44.5" cy="104" rx="14" ry="22" fill={`url(#woodGrad_${uid})`} />
              <ellipse cx="44.5" cy="104" rx="9" ry="15" fill="#9E7248" opacity="0.45" />
            </g>

            <rect x="37" y="166" width="16" height="16" rx="6" fill="#FAF6F0" stroke="#C99A45" strokeWidth="2" />
            <rect x="35" y="168" width="9" height="4" rx="2" fill={`url(#brassGrad_${uid})`} />
            <rect x="35" y="173" width="10" height="4" rx="2" fill={`url(#brassGrad_${uid})`} />
            <rect x="36" y="178" width="9" height="4" rx="2" fill={`url(#brassGrad_${uid})`} />
          </g>
        )}

        {!cropped && (
          <g className={animated ? 'bot-hand-wave' : ''}>
            <circle cx="242" cy="184" r="11" fill={`url(#brassGrad_${uid})`} />
            <path d="M246 184 Q 268 176 274 152" fill="none" stroke="#FAF6F0" strokeWidth="14" strokeLinecap="round" />
            <circle cx="274" cy="152" r="7" fill={`url(#brassGrad_${uid})`} />
            <g transform="translate(274, 140) rotate(16)">
              <rect x="-8" y="-8" width="16" height="15" rx="6" fill="#FAF6F0" stroke="#C99A45" strokeWidth="1.8" />
              <rect x="-8" y="-17" width="3.5" height="10" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="-3" y="-19" width="3.5" height="12" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="2" y="-18" width="3.5" height="11" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="6.5" y="-15" width="3.5" height="9" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="-13" y="-6" width="7" height="3.5" rx="1.7" fill={`url(#brassGrad_${uid})`} transform="rotate(-25 -10 -4)" />
            </g>
          </g>
        )}

        {/* Pot Side Handles */}
        <path d="M84 126 C 58 124, 58 144, 82 146" fill="none" stroke="#B84B25" strokeWidth="9" strokeLinecap="round" />
        <path d="M84 125 C 61 123, 61 141, 82 143" fill="none" stroke="#E06D44" strokeWidth="4" strokeLinecap="round" />

        <path d="M236 126 C 262 124, 262 144, 238 146" fill="none" stroke="#B84B25" strokeWidth="9" strokeLinecap="round" />
        <path d="M236 125 C 259 123, 259 141, 238 143" fill="none" stroke="#E06D44" strokeWidth="4" strokeLinecap="round" />

        {/* Main Dutch Oven Pot Body */}
        <path
          d="M80 118 L240 118 L242 188 C242 234, 212 256, 160 256 C108 256, 78 234, 78 188 Z"
          fill={`url(#potBodyGrad_${uid})`}
        />

        {/* Ceramic Enamel Rim & Highlight */}
        <rect x="76" y="112" width="168" height="10" rx="5" fill="#FAF6F0" stroke="#D6C9B8" strokeWidth="1.5" />
        <path d="M94 132 L94 192 C94 214, 102 228, 114 236" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.22" />

        {/* Simmering Dutch Oven Lid */}
        <g className={animated ? 'bot-lid-simmer' : ''} transform={!animated ? 'rotate(-8 112 108)' : undefined}>
          <path d="M74 106 C 74 84, 246 84, 246 106 Z" fill={`url(#lidGrad_${uid})`} />
          <ellipse cx="160" cy="92" rx="64" ry="7" fill="none" stroke="#9E3F1E" strokeWidth="2" opacity="0.5" />
          <ellipse cx="160" cy="88" rx="40" ry="5" fill="none" stroke="#F08A65" strokeWidth="2" opacity="0.6" />
          <rect x="70" y="103" width="180" height="7" rx="3.5" fill="#B84B25" />
          <rect x="152" y="74" width="16" height="11" rx="3" fill={`url(#brassGrad_${uid})`} />
          <ellipse cx="160" cy="72" rx="18" ry="6" fill={`url(#brassGrad_${uid})`} />
          <ellipse cx="160" cy="70.5" rx="13" ry="3" fill="#FFF0C2" opacity="0.55" />
        </g>

        {/* Digital Visor / Face Screen */}
        <rect x="104" y="130" width="112" height="72" rx="18" fill="#4A352D" />
        <rect x="108" y="134" width="104" height="64" rx="15" fill={`url(#screenGrad_${uid})`} />

        {/* Glowing Amber Facial Expression */}
        <g filter={`url(#ledGlow_${uid})`} className={animated ? 'bot-face-glow' : ''}>
          <ellipse cx="125" cy="177" rx="10" ry="6" fill={`url(#cheekBlush_${uid})`} />
          <ellipse cx="195" cy="177" rx="10" ry="6" fill={`url(#cheekBlush_${uid})`} />

          <path d="M126 147 Q 135 142 144 146" fill="none" stroke={`url(#ledAmber_${uid})`} strokeWidth="3" strokeLinecap="round" />
          <path d="M176 146 Q 185 142 194 147" fill="none" stroke={`url(#ledAmber_${uid})`} strokeWidth="3" strokeLinecap="round" />

          <path d="M124 166 C 124 152, 146 152, 146 166 Z" fill={`url(#ledAmber_${uid})`} />
          <path d="M174 166 C 174 152, 196 152, 196 166 Z" fill={`url(#ledAmber_${uid})`} />

          <path d="M150 176 Q 160 187 170 176" fill="none" stroke={`url(#ledAmber_${uid})`} strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Sage Gingham Neckerchief & Knot */}
        <g>
          <path d="M80 196 Q 160 226 240 196 L 238 209 Q 160 239 82 209 Z" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.2" />
          <path d="M154 218 L 136 238 L 149 242 L 160 223 Z" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M166 218 L 184 238 L 171 242 L 160 223 Z" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="151" y="211" width="18" height="14" rx="5" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.4" />
        </g>
      </g>
    </svg>
  );
}

// --- CUSTOM WARM KITCHEN NAVIGATION & SEARCH ICONS ---
function CookbookNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 5.5C4 4.67 4.67 4 5.5 4H10.5C11.33 4 12 4.67 12 5.5V19.5C12 18.67 11.33 18 10.5 18H5.5C4.67 18 4 18.67 4 19.5V5.5Z"
        fill={active ? '#C85A32' : '#F3ECE1'}
        stroke={active ? '#A84622' : '#6E615A'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M20 5.5C20 4.67 19.33 4 18.5 4H13.5C12.67 4 12 4.67 12 5.5V19.5C12 18.67 12.67 18 13.5 18H18.5C19.33 18 20 18.67 20 19.5V5.5Z"
        fill={active ? '#E06D44' : '#FAF6F0'}
        stroke={active ? '#A84622' : '#6E615A'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M15 4V9.5L16.5 8.3L18 9.5V4" fill="#C99A45" />
    </svg>
  );
}

function EventsNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="5"
        width="17"
        height="15.5"
        rx="3"
        fill={active ? '#FAF6F0' : '#F3ECE1'}
        stroke={active ? '#C85A32' : '#6E615A'}
        strokeWidth="1.6"
      />
      <path
        d="M3.5 8C3.5 6.34 4.84 5 6.5 5H17.5C19.16 5 20.5 6.34 20.5 8V9.5H3.5V8Z"
        fill={active ? '#C85A32' : '#8C7D74'}
      />
      <path d="M8 3.2V6.2M16 3.2V6.2" stroke="#C99A45" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="8.5" cy="13" r="1.2" fill={active ? '#4A5D4E' : '#6E615A'} />
      <circle cx="12" cy="13" r="1.2" fill={active ? '#C85A32' : '#6E615A'} />
      <circle cx="15.5" cy="13" r="1.2" fill={active ? '#4A5D4E' : '#6E615A'} />
      <circle cx="8.5" cy="16.5" r="1.2" fill={active ? '#C99A45' : '#6E615A'} />
      <circle cx="12" cy="16.5" r="1.2" fill={active ? '#4A5D4E' : '#6E615A'} />
    </svg>
  );
}

function CommunityNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 15.5C5 11.36 8.13 8 12 8C15.87 8 19 11.36 19 15.5H5Z"
        fill={active ? '#E06D44' : '#F3ECE1'}
        stroke={active ? '#C85A32' : '#6E615A'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="6.2" r="1.5" fill="#C99A45" />
      <path
        d="M3 16.5H21"
        stroke={active ? '#2C221E' : '#6E615A'}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6.5 18.8H17.5"
        stroke={active ? '#4A5D4E' : '#8C7D74'}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AddAiNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5.5 11.5H18.5V16.2C18.5 18.3 16.8 20 14.7 20H9.3C7.2 20 5.5 18.3 5.5 16.2V11.5Z"
        fill={active ? '#C85A32' : '#F3ECE1'}
        stroke={active ? '#A84622' : '#6E615A'}
        strokeWidth="1.6"
      />
      <path
        d="M3.8 12.5H5.5M18.5 12.5H20.2"
        stroke={active ? '#A84622' : '#6E615A'}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6 9.5C6 8.4 8.7 7.5 12 7.5C15.3 7.5 18 8.4 18 9.5H6Z"
        fill={active ? '#E06D44' : '#D4C8B8'}
        stroke={active ? '#A84622' : '#6E615A'}
        strokeWidth="1.4"
      />
      <path
        d="M17.5 2.5L18.2 4.3L20 5L18.2 5.7L17.5 7.5L16.8 5.7L15 5L16.8 4.3L17.5 2.5Z"
        fill="#F4A259"
        stroke="#C99A45"
        strokeWidth="0.7"
      />
    </svg>
  );
}

function ProfileNavIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8.5 4.5C9.5 6.2 10.7 7 12 7C13.3 7 14.5 6.2 15.5 4.5L17.5 9.5V19C17.5 19.83 16.83 20.5 16 20.5H8C7.17 20.5 6.5 19.83 6.5 19V9.5L8.5 4.5Z"
        fill={active ? '#4A5D4E' : '#E8EDE9'}
        stroke={active ? '#2C221E' : '#6E615A'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M4.2 10.5H6.5M17.5 10.5H19.8"
        stroke={active ? '#C85A32' : '#6E615A'}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M9 13.5H15V16.5C15 17.33 14.33 18 13.5 18H10.5C9.67 18 9 17.33 9 16.5V13.5Z"
        fill={active ? '#FAF6F0' : '#F3ECE1'}
        stroke={active ? '#C99A45' : '#6E615A'}
        strokeWidth="1.3"
      />
    </svg>
  );
}

function SearchKitchenIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="10.5"
        cy="10.5"
        r="6.5"
        fill="#FAF6F0"
        stroke="#C85A32"
        strokeWidth="2"
      />
      <circle
        cx="10.5"
        cy="10.5"
        r="4.5"
        stroke="#C99A45"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M15.4 15.4L20.2 20.2"
        stroke="#875E38"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TrashCanIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 7H19.5"
        stroke="#C85A32"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M9.5 7V5.2C9.5 4.54 10.04 4 10.7 4H13.3C13.96 4 14.5 4.54 14.5 5.2V7"
        stroke="#875E38"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6.8 7L7.6 18.6C7.68 19.67 8.57 20.5 9.64 20.5H14.36C15.43 20.5 16.32 19.67 16.4 18.6L17.2 7H6.8Z"
        fill="#FAF6F0"
        stroke="#C85A32"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M10.3 10.5V16.8M13.7 10.5V16.8"
        stroke="#C99A45"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SharedClocheIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 15.5C5 11.36 8.13 8 12 8C15.87 8 19 11.36 19 15.5H5Z"
        fill="#E06D44"
        stroke="#4A5D4E"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="6.2" r="1.5" fill="#C99A45" />
      <path
        d="M3 16.5H21"
        stroke="#4A5D4E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PrivateLockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7.5 10.5V7.5C7.5 5.01 9.51 3 12 3C14.49 3 16.5 5.01 16.5 7.5V10.5"
        stroke="#6E615A"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <rect
        x="5"
        y="10.5"
        width="14"
        height="10.5"
        rx="3"
        fill="#FAF6F0"
        stroke="#6E615A"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="15.2" r="1.4" fill="#C99A45" />
      <path d="M12 16.4V18.2" stroke="#C99A45" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// --- HELPER TO LOAD MAMMOTH .DOCX PARSER IN BOTH VITE & CANVAS ---
async function extractDocxArrayBuffer(arrayBuffer) {
  if (typeof window !== 'undefined' && window.mammoth) {
    const res = await window.mammoth.extractRawText({ arrayBuffer });
    return res.value || '';
  }
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/mammoth/mammoth.browser.min.js';
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
  if (window.mammoth) {
    const res = await window.mammoth.extractRawText({ arrayBuffer });
    return res.value || '';
  }
  return '';
}

// --- LOCAL STORAGE CACHE KEYS (Instant Offline Support + Fallback) ---
const STORAGE_KEYS = {
  USERS: 'braise_bot_users_pwa_v1',
  RECIPES: 'braise_bot_recipes_pwa_v1',
  EVENTS: 'braise_bot_events_pwa_v1',
  SAVED_MAP: 'braise_bot_saved_pwa_v1',
  ACTIVE_USER: 'braise_bot_active_user_pwa_v1',
  UNIT_SYS: 'braise_bot_unit_pwa_v1'
};

const STARTER_RECIPES = [
  {
    id: 'rec_pit_beef',
    title: 'Smoked Eye of Round Pit Beef',
    category: 'Mains',
    tags: ['BBQ', 'Smoker', 'Baltimore', 'Meal Prep'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 20,
    cookTime: 90,
    baseServings: 6,
    advancePrepHint: 'Season the roast and whisk Tiger Sauce up to 24 hours in advance; chill uncovered on a wire rack in the fridge.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    notes: 'Smoke over indirect heat at 250°F until 125°F internal, then sear hard over direct coals to 132°F medium-rare. Slice paper-thin against the grain.',
    ingredients: [
      { name: 'Eye of round beef roast', usQty: 3, usUnit: 'lbs', grams: 1360 },
      { name: 'Kosher salt', usQty: 1.5, usUnit: 'tbsp', grams: 24 },
      { name: 'Coarse black pepper', usQty: 1, usUnit: 'tbsp', grams: 9 },
      { name: 'Garlic powder', usQty: 2, usUnit: 'tsp', grams: 6 },
      { name: 'Smoked paprika', usQty: 2, usUnit: 'tsp', grams: 5 },
      { name: 'Prepared horseradish (for tiger sauce)', usQty: 0.5, usUnit: 'cup', grams: 120 },
      { name: 'Mayonnaise', usQty: 0.5, usUnit: 'cup', grams: 110 }
    ],
    steps: [
      'Pat the eye of round roast completely dry with paper towels and trim any thick silver skin.',
      'Mix kosher salt, coarse black pepper, garlic powder, and smoked paprika. Coat the roast evenly on all sides.',
      'Set up two-zone indirect heat at 250°F. Smoke the roast until internal temperature reaches 125°F (about 75–90 minutes).',
      'Whisk horseradish and mayonnaise together in a small bowl for the Tiger Sauce; chill until serving.',
      'Move the roast directly over hot coals and sear 60–90 seconds per side until a dark crust forms and internal temp hits 132°F.',
      'Rest tented under foil for 15 minutes, then slice paper-thin across the grain.'
    ]
  },
  {
    id: 'rec_dirty_rice',
    title: 'Cajun Dirty Rice (No-Pork Edition)',
    category: 'Sides',
    tags: ['Cajun', 'Creole', 'One-Pot', 'Meal Prep'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 15,
    cookTime: 35,
    baseServings: 8,
    advancePrepHint: 'Dice the Cajun Holy Trinity (onion, bell pepper, celery) and mince garlic the day before; store in an airtight container.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    notes: 'Uses seasoned ground beef with the Cajun Holy Trinity for deep savory richness without pork.',
    ingredients: [
      { name: 'Long-grain white rice, rinsed', usQty: 2, usUnit: 'cups', grams: 370 },
      { name: 'Lean ground beef (85/15)', usQty: 1, usUnit: 'lb', grams: 454 },
      { name: 'Yellow onion, finely diced', usQty: 1, usUnit: 'cup', grams: 160 },
      { name: 'Green bell pepper, finely diced', usQty: 0.75, usUnit: 'cup', grams: 110 },
      { name: 'Celery stalks, finely diced', usQty: 0.5, usUnit: 'cup', grams: 60 },
      { name: 'Garlic cloves, minced', usQty: 4, usUnit: 'cloves', grams: 12 },
      { name: 'Low-sodium chicken broth', usQty: 3.5, usUnit: 'cups', grams: 840 },
      { name: 'Cajun seasoning', usQty: 1.5, usUnit: 'tbsp', grams: 14 }
    ],
    steps: [
      'Brown the ground beef in a heavy Dutch oven over medium-high heat, breaking it into fine crumbles.',
      'Add diced onion, green bell pepper, and celery directly into the rendered drippings. Sauté for 6–8 minutes until softened.',
      'Stir in minced garlic and Cajun seasoning; cook 1 minute until fragrant.',
      'Add rinsed white rice and toast in the pan for 2 minutes, stirring constantly.',
      'Pour in chicken broth, bring to a boil, then cover tightly and simmer on low for 20 minutes.',
      'Remove from heat, let steam covered for 5 minutes, and fluff with a fork.'
    ]
  },
  {
    id: 'rec_fried_chicken',
    title: 'Buttermilk Crispy Fried Chicken',
    category: 'Mains',
    tags: ['Southern', 'Comfort Food', 'Sunday Dinner'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 25,
    cookTime: 30,
    baseServings: 6,
    advancePrepHint: 'Brine chicken pieces in seasoned buttermilk for 12–24 hours in the refrigerator for maximum juiciness.',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80',
    notes: 'Double-dredged in seasoned flour for craggy, extra-crunchy golden crust that stays crisp while resting on a wire rack.',
    ingredients: [
      { name: 'Bone-in chicken thighs and drumsticks', usQty: 3, usUnit: 'lbs', grams: 1360 },
      { name: 'Whole buttermilk', usQty: 2, usUnit: 'cups', grams: 480 },
      { name: 'All-purpose flour', usQty: 2.5, usUnit: 'cups', grams: 315 },
      { name: 'Cornstarch', usQty: 0.5, usUnit: 'cup', grams: 65 },
      { name: 'Kosher salt', usQty: 1, usUnit: 'tbsp', grams: 16 },
      { name: 'Smoked paprika', usQty: 2, usUnit: 'tsp', grams: 5 },
      { name: 'Garlic powder', usQty: 2, usUnit: 'tsp', grams: 6 },
      { name: 'Neutral frying oil (peanut or canola)', usQty: 4, usUnit: 'cups', grams: 880 }
    ],
    steps: [
      'Whisk buttermilk with half the salt and paprika; submerge chicken and refrigerate at least 4 hours or overnight.',
      'Whisk flour, cornstarch, remaining salt, paprika, and garlic powder in a shallow dish; drizzle in 2 tbsp buttermilk for flaky bits.',
      'Heat oil in a heavy Dutch oven to 350°F. Dredge chicken pieces firmly in the flour mixture.',
      'Fry in batches for 12–15 minutes per batch, turning halfway, until deep golden brown and 175°F internal.',
      'Drain on a wire cooling rack (never paper towels) to keep crust crisp.'
    ]
  },
  {
    id: 'rec_green_beans',
    title: 'Blistered Garlic & Lemon Green Beans',
    category: 'Sides',
    tags: ['Weeknight', 'Quick', 'Healthy'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 10,
    cookTime: 12,
    baseServings: 6,
    advancePrepHint: 'Trim stem ends off green beans and slice shallots/garlic up to 1 day ahead; store chilled in a damp towel.',
    image: 'https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=800&q=80',
    notes: 'Fast high-heat skillet blister keeps green beans bright emerald and crisp-tender.',
    ingredients: [
      { name: 'Fresh green beans, trimmed', usQty: 1.5, usUnit: 'lbs', grams: 680 },
      { name: 'Olive oil', usQty: 2, usUnit: 'tbsp', grams: 28 },
      { name: 'Garlic cloves, thinly sliced', usQty: 4, usUnit: 'cloves', grams: 12 },
      { name: 'Kosher salt', usQty: 1, usUnit: 'tsp', grams: 6 },
      { name: 'Fresh lemon juice', usQty: 1.5, usUnit: 'tbsp', grams: 22 },
      { name: 'Unsalted butter', usQty: 1, usUnit: 'tbsp', grams: 14 }
    ],
    steps: [
      'Heat olive oil in a large skillet over high heat until shimmering.',
      'Add trimmed green beans and kosher salt; cook undisturbed 2 minutes to blister, then toss for 5–6 minutes.',
      'Reduce heat to medium, add sliced garlic and butter, and toss 1 minute until fragrant.',
      'Finish off-heat with fresh lemon juice and serve immediately.'
    ]
  },
  {
    id: 'rec_cheddar_biscuits',
    title: 'Sharp Cheddar & Chive Drop Biscuits',
    category: 'Baking',
    tags: ['Southern', 'Quick', 'Comfort Food'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 10,
    cookTime: 14,
    baseServings: 12,
    advancePrepHint: 'Whisk dry ingredients and grate sharp cheddar the day before; keep cheese chilled and fold in cold butter right before baking.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    notes: 'No rolling or cutting required—scoop directly onto parchment for craggy, golden edges.',
    ingredients: [
      { name: 'All-purpose flour', usQty: 2, usUnit: 'cups', grams: 250 },
      { name: 'Baking powder', usQty: 1, usUnit: 'tbsp', grams: 12 },
      { name: 'Cold unsalted butter, cubed', usQty: 0.5, usUnit: 'cup', grams: 113 },
      { name: 'Sharp cheddar cheese, shredded', usQty: 1.5, usUnit: 'cups', grams: 170 },
      { name: 'Fresh chives, finely snipped', usQty: 0.25, usUnit: 'cup', grams: 12 },
      { name: 'Cold whole buttermilk', usQty: 1, usUnit: 'cup', grams: 240 },
      { name: 'Kosher salt', usQty: 0.75, usUnit: 'tsp', grams: 4 }
    ],
    steps: [
      'Preheat oven to 425°F and line a baking sheet with parchment paper.',
      'Whisk flour, baking powder, and kosher salt in a large bowl. Cut in cold cubed butter until pea-sized crumbs remain.',
      'Fold in shredded sharp cheddar and fresh chives.',
      'Pour in cold buttermilk and stir gently just until a shaggy dough forms—do not overmix.',
      'Drop 12 mounds onto the parchment-lined sheet and bake 12–14 minutes until deeply golden on top.'
    ]
  },
  {
    id: 'rec_pit_tiger_sauce',
    title: 'Baltimore Horseradish Tiger Sauce',
    category: 'Sauces & Rubs',
    tags: ['Baltimore', 'BBQ', 'Make-Ahead', 'No-Cook'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 5,
    cookTime: 0,
    baseServings: 8,
    advancePrepHint: 'Whisk together 1–2 days in advance and store chilled in a mason jar so the horseradish flavor deepens.',
    image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=80',
    notes: 'Bright, creamy, sinus-clearing condiment built for smoked pit beef, roast beef sandwiches, or crispy fries.',
    ingredients: [
      { name: 'Mayonnaise', usQty: 0.75, usUnit: 'cup', grams: 165 },
      { name: 'Sour cream or plain Greek yogurt', usQty: 0.25, usUnit: 'cup', grams: 60 },
      { name: 'Prepared white horseradish, drained', usQty: 0.5, usUnit: 'cup', grams: 120 },
      { name: 'Apple cider vinegar', usQty: 1, usUnit: 'tbsp', grams: 15 },
      { name: 'Dijon mustard', usQty: 1, usUnit: 'tsp', grams: 5 },
      { name: 'Kosher salt & cracked black pepper', usQty: 0.5, usUnit: 'tsp', grams: 3 }
    ],
    steps: [
      'Combine mayonnaise, sour cream, drained prepared horseradish, apple cider vinegar, and Dijon mustard in a mixing bowl.',
      'Season with kosher salt and freshly cracked black pepper and whisk until completely smooth.',
      'Cover and refrigerate at least 30 minutes before serving.'
    ]
  },
  {
    id: 'rec_bourbon_peach_smash',
    title: 'Smoked Honey & Peach Bourbon Smash (Batch)',
    category: 'Drinks & Cocktails',
    tags: ['Batch Cocktail', 'Party', 'Summer', 'Make-Ahead'],
    authorId: 'system',
    authorName: 'Family Starter',
    isStarter: true,
    isCommunity: true,
    prepTime: 10,
    cookTime: 0,
    baseServings: 6,
    advancePrepHint: 'Batch the bourbon, peach nectar, lemon juice, and honey syrup in a pitcher up to 24 hours ahead; keep chilled and pour over fresh ice with mint.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    notes: 'Scales effortlessly from 1 glass to a full backyard pitcher; swap bourbon for iced black tea for a zero-proof version.',
    ingredients: [
      { name: 'Kentucky straight bourbon whiskey', usQty: 1.5, usUnit: 'cups', grams: 355 },
      { name: 'Fresh lemon juice', usQty: 0.75, usUnit: 'cup', grams: 180 },
      { name: 'Honey simple syrup (1:1 honey & warm water)', usQty: 0.5, usUnit: 'cup', grams: 150 },
      { name: 'Ripe peach slices or peach nectar', usQty: 1, usUnit: 'cup', grams: 240 },
      { name: 'Fresh mint leaves', usQty: 0.5, usUnit: 'cup', grams: 15 },
      { name: 'Chilled club soda (to top)', usQty: 1.5, usUnit: 'cups', grams: 355 }
    ],
    steps: [
      'Gently muddle fresh mint leaves and peach slices with honey syrup in the bottom of a large pitcher.',
      'Stir in bourbon and fresh lemon juice, then chill in the refrigerator until guests arrive.',
      'Pour over rocks glasses filled with crushed ice, top each glass with a splash of chilled club soda, and garnish with a mint sprig.'
    ]
  },
  {
    id: 'rec_community_carbonara',
    title: 'Uncle Marcus’s Classic Bacon & Pea Pasta',
    category: 'Mains',
    tags: ['Italian', 'Weeknight', 'Quick'],
    authorId: 'system_community',
    authorName: 'Uncle Marcus',
    isStarter: false,
    isCommunity: true,
    prepTime: 10,
    cookTime: 20,
    baseServings: 4,
    advancePrepHint: 'Grate Parmesan cheese and dice bacon ahead of time.',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80',
    notes: 'Shared to the family community board! Great test recipe for dietary restriction alerts.',
    ingredients: [
      { name: 'Spaghetti or rigatoni', usQty: 1, usUnit: 'lb', grams: 454 },
      { name: 'Thick-cut pork bacon, diced', usQty: 6, usUnit: 'oz', grams: 170 },
      { name: 'Sweet green peas', usQty: 1, usUnit: 'cup', grams: 145 },
      { name: 'Parmesan cheese, freshly grated', usQty: 1, usUnit: 'cup', grams: 100 },
      { name: 'Large egg yolks', usQty: 3, usUnit: 'yolks', grams: 54 },
      { name: 'Black pepper', usQty: 1, usUnit: 'tsp', grams: 3 }
    ],
    steps: [
      'Boil salted water and cook pasta until al dente, reserving 1 cup of starchy pasta water.',
      'Crisp the diced pork bacon in a wide skillet over medium heat. Toss in green peas for the final 2 minutes.',
      'Whisk egg yolks, grated Parmesan, and black pepper in a bowl.',
      'Toss hot drained pasta into the skillet off-heat, then slowly stream in egg mixture and splash of pasta water until glossy.'
    ]
  }
];

const INITIAL_EVENTS = [
  {
    id: 'evt_sunday_supper',
    ownerId: 'guest',
    title: 'Sunday Family Fried Chicken Supper',
    mealDate: 'Sunday',
    mealTime: '18:00',
    guests: 8,
    recipeIds: ['rec_fried_chicken', 'rec_dirty_rice', 'rec_green_beans', 'rec_cheddar_biscuits']
  }
];

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function formatNumber(num) {
  if (num === 0) return '0';
  if (Number.isInteger(num)) return num.toString();
  const rounded = Math.round(num * 100) / 100;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  const fracMap = [
    [0.125, '⅛'], [0.25, '¼'], [0.33, '⅓'], [0.375, '⅜'],
    [0.5, '½'], [0.625, '⅝'], [0.66, '⅔'], [0.75, '¾'], [0.875, '⅞']
  ];
  for (const [val, symbol] of fracMap) {
    if (Math.abs(frac - val) < 0.04) {
      return whole > 0 ? `${whole} ${symbol}` : symbol;
    }
  }
  return rounded.toString();
}

function findRestrictedMatches(ingredients, restrictions) {
  if (!restrictions || restrictions.length === 0) return [];
  const matches = new Set();
  ingredients.forEach(ing => {
    const lowerName = ing.name.toLowerCase();
    restrictions.forEach(res => {
      const cleanRes = res.trim().toLowerCase();
      if (cleanRes && lowerName.includes(cleanRes)) {
        matches.add(res);
      }
    });
  });
  return Array.from(matches);
}

function formatClockMinutes(totalMinutes) {
  let mins = ((totalMinutes % 1440) + 1440) % 1440;
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const ampm = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${m.toString().padStart(2, '0')} ${ampm}`;
}

function parseTimeToMinutes(timeStr) {
  const [h, m] = (timeStr || '18:00').split(':').map(Number);
  return (h || 18) * 60 + (m || 0);
}

function compressDishImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 900;
        let width = img.width;
        let height = img.height;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function buildFallbackPantryRecipe(promptText, category, restrictions) {
  const lowerPrompt = promptText.toLowerCase();
  const restrictedLower = (restrictions || []).map(r => r.toLowerCase().trim()).filter(Boolean);
  const isAllowed = (item) => !restrictedLower.some(res => item.toLowerCase().includes(res));

  const hasChickenThighs = lowerPrompt.includes('thigh');
  const hasChicken = lowerPrompt.includes('chicken') || lowerPrompt.includes('wing') || lowerPrompt.includes('breast');
  const hasBeef = lowerPrompt.includes('beef') || lowerPrompt.includes('steak') || lowerPrompt.includes('ground');
  const hasSalmon = lowerPrompt.includes('salmon') || lowerPrompt.includes('fish') || lowerPrompt.includes('shrimp');
  const hasRice = /\brice\b/.test(lowerPrompt);

  if (hasChicken && hasRice) {
    const chickenCut = hasChickenThighs ? 'Bone-in or boneless chicken thighs' : 'Chicken breast or thighs, cubed';
    const rawIngredients = [
      { name: chickenCut, usQty: 1.5, usUnit: 'lbs', grams: 680 },
      { name: 'Long-grain white or jasmine rice, rinsed', usQty: 1.5, usUnit: 'cups', grams: 280 },
      { name: 'Mixed seasonal vegetables, chopped', usQty: 2, usUnit: 'cups', grams: 300 },
      { name: 'Low-sodium chicken broth', usQty: 2.75, usUnit: 'cups', grams: 660 },
      { name: 'Olive oil or butter', usQty: 1.5, usUnit: 'tbsp', grams: 21 },
      { name: 'Garlic powder', usQty: 1.5, usUnit: 'tsp', grams: 5 },
      { name: 'Smoked paprika', usQty: 1, usUnit: 'tsp', grams: 3 },
      { name: 'Kosher salt & black pepper', usQty: 1.5, usUnit: 'tsp', grams: 8 }
    ].filter(ing => isAllowed(ing.name));

    return {
      title: `One-Pot Garlic Herb ${hasChickenThighs ? 'Chicken Thighs' : 'Chicken'} & Rice`,
      category: category || 'Mains',
      tags: ['One-Pot', 'Meal Prep', 'Weeknight'],
      prepTime: 10,
      cookTime: 30,
      baseServings: 4,
      advancePrepHint: 'Season the chicken with garlic powder, smoked paprika, salt, and pepper up to 24 hours ahead.',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80',
      notes: 'Golden-seared chicken simmered in savory broth with fluffy aromatic rice and tender vegetables in a single pot.',
      ingredients: rawIngredients,
      steps: [
        `Pat ${chickenCut.toLowerCase()} dry and season generously with kosher salt, black pepper, garlic powder, and smoked paprika.`,
        'Sear chicken in olive oil over medium-high heat for 5–6 minutes until golden brown; transfer to a plate.',
        'Toast rinsed rice in the pan drippings for 1 minute, then stir in chicken broth and bring to a boil.',
        'Nestle chicken on top, cover tightly, and simmer on low for 15 minutes, then scatter vegetables over top and steam 6–8 more minutes.'
      ]
    };
  }

  if (hasSalmon) {
    return {
      title: 'Miso-Ginger Glazed Salmon & Roasted Greens',
      category: category || 'Mains',
      tags: ['Japanese', 'Healthy', 'Quick', 'Weeknight'],
      prepTime: 10,
      cookTime: 16,
      baseServings: 4,
      advancePrepHint: 'Whisk the miso-ginger glaze up to 2 days in advance and keep chilled.',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
      notes: 'Caramelized sweet-savory miso salmon roasted alongside crisp-tender greens on a single sheet pan in under 20 minutes.',
      ingredients: [
        { name: 'Center-cut salmon fillets, skin-on', usQty: 1.5, usUnit: 'lbs', grams: 680 },
        { name: 'White miso paste or Dijon mustard', usQty: 2, usUnit: 'tbsp', grams: 36 },
        { name: 'Low-sodium tamari or soy sauce', usQty: 1.5, usUnit: 'tbsp', grams: 22 },
        { name: 'Pure maple syrup or honey', usQty: 1, usUnit: 'tbsp', grams: 20 },
        { name: 'Fresh ginger or garlic, grated', usQty: 1, usUnit: 'tbsp', grams: 8 },
        { name: 'Fresh asparagus or broccoli spears', usQty: 1, usUnit: 'lb', grams: 454 }
      ].filter(ing => isAllowed(ing.name)),
      steps: [
        'Preheat oven to 425°F and line a sheet pan with parchment.',
        'Whisk miso paste, tamari, maple syrup, and grated ginger until smooth.',
        'Brush salmon generously with glaze and roast alongside vegetables for 12–14 minutes until flaky.'
      ]
    };
  }

  const cleanedList = promptText
    .replace(/i have|what can i make|with|using|please|make me|recipe for|some|and|leftover|available|ingredients/gi, ',')
    .split(/[,;\n]+/)
    .map(s => s.trim())
    .filter(s => s.length > 1 && s.length < 40 && isAllowed(s));

  const pantryIngredients = cleanedList.slice(0, 6).map(item => ({
    name: item.charAt(0).toUpperCase() + item.slice(1),
    usQty: 1,
    usUnit: 'portion',
    grams: 225
  }));

  const finalIngredients = [
    ...(pantryIngredients.length > 0
      ? pantryIngredients
      : [{ name: hasBeef ? 'Beef strips or ground beef' : 'Your main protein & vegetables', usQty: 1.5, usUnit: 'lbs', grams: 680 }]),
    { name: 'Olive oil or butter', usQty: 2, usUnit: 'tbsp', grams: 28 },
    { name: 'Garlic cloves, minced', usQty: 3, usUnit: 'cloves', grams: 9 },
    { name: 'Kosher salt & cracked black pepper', usQty: 1.5, usUnit: 'tsp', grams: 8 }
  ].filter(ing => isAllowed(ing.name));

  const mainNames = pantryIngredients.length > 0
    ? pantryIngredients.map(i => i.name).slice(0, 3).join(', ')
    : 'Custom Pantry Harvest';

  return {
    title: `Pantry Skillet: ${mainNames}`,
    category: category || 'Mains',
    tags: ['Weeknight', 'One-Pan', 'Pantry'],
    prepTime: 12,
    cookTime: 25,
    baseServings: 4,
    advancePrepHint: 'Portion and season your main ingredients ahead of time for a fast weeknight cook.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    notes: `A hearty, flavor-packed skillet meal starring ${mainNames.toLowerCase()}, seared with garlic and olive oil for a quick, satisfying dinner.`,
    ingredients: finalIngredients,
    steps: [
      `Prep and portion your available ingredients (${mainNames.toLowerCase()}) into even, bite-sized pieces.`,
      'Heat olive oil in a wide skillet over medium-high heat and sear heartier proteins or vegetables until golden brown.',
      'Add remaining vegetables, minced garlic, kosher salt, and black pepper, tossing for 4–5 minutes until tender and aromatic.'
    ]
  };
}

function getAICoachSuggestion(recipe, userQuery, restrictions) {
  const q = userQuery.toLowerCase();
  const restrictedMatches = findRestrictedMatches(recipe.ingredients, restrictions);

  if (q.includes('restrict') || q.includes('safe') || q.includes('swap') || (restrictedMatches.length > 0 && q.includes('fix'))) {
    if (restrictedMatches.length === 0) {
      return {
        summary: `Good news! Every ingredient in "${recipe.title}" already aligns with your dietary profile (${restrictions.join(', ') || 'no restrictions'}).`,
        swaps: []
      };
    }
    const swaps = restrictedMatches.map(item => {
      const lower = item.toLowerCase();
      if (lower.includes('pork') || lower.includes('bacon')) {
        return {
          originalMatch: 'pork',
          replacementName: 'Smoked beef bacon or diced turkey breast + ½ tsp smoked paprika',
          usQty: 6, usUnit: 'oz', grams: 170,
          reason: 'Delivers identical smoky, salty richness without pork.'
        };
      }
      if (lower.includes('pea')) {
        return {
          originalMatch: 'pea',
          replacementName: 'Diced zucchini or baby spinach (wilted at the end)',
          usQty: 1, usUnit: 'cup', grams: 130,
          reason: 'Adds fresh green color and tender texture without green peas.'
        };
      }
      return {
        originalMatch: item,
        replacementName: `Chef-approved ${item}-free alternative`,
        usQty: 1, usUnit: 'cup', grams: 120,
        reason: `Removes ${item} while preserving dish balance.`
      };
    });
    return {
      summary: `I found ${swaps.length} ingredient(s) matching your dietary exclusions (${restrictedMatches.join(', ')}). Apply the 1-click swaps below:`,
      swaps
    };
  }

  return {
    summary: `For "${recipe.title}", you can swap any missing aromatic or fat 1:1 (e.g., avocado oil for butter, shallots for yellow onion, or tamari for soy sauce) without altering cook times.`,
    swaps: []
  };
}

function buildEventMasterPlan(event, allRecipes) {
  const selectedRecipes = event.recipeIds
    .map(id => allRecipes.find(r => r.id === id))
    .filter(Boolean);

  const serveMins = parseTimeToMinutes(event.mealTime);
  const shoppingMap = new Map();

  selectedRecipes.forEach(recipe => {
    const ratio = (Number(event.guests) || recipe.baseServings) / recipe.baseServings;
    recipe.ingredients.forEach(ing => {
      const key = `${ing.name.trim().toLowerCase()}|${ing.usUnit.trim().toLowerCase()}`;
      if (shoppingMap.has(key)) {
        const existing = shoppingMap.get(key);
        existing.usQty += ing.usQty * ratio;
        existing.grams += ing.grams * ratio;
        if (!existing.dishes.includes(recipe.title)) existing.dishes.push(recipe.title);
      } else {
        shoppingMap.set(key, {
          name: ing.name,
          usQty: ing.usQty * ratio,
          usUnit: ing.usUnit,
          grams: ing.grams * ratio,
          dishes: [recipe.title]
        });
      }
    });
  });

  const dayBeforeTasks = selectedRecipes.map(r => ({
    dish: r.title,
    hint: r.advancePrepHint || `Review ingredients, measure spices, and pre-chop produce for ${r.title} the evening before.`
  }));

  const timelineItems = [];
  selectedRecipes.forEach(r => {
    const cookStart = serveMins - (Number(r.cookTime) || 20);
    const prepStart = cookStart - (Number(r.prepTime) || 10);

    if (r.prepTime > 0) {
      timelineItems.push({
        atMins: prepStart,
        timeLabel: formatClockMinutes(prepStart),
        phase: 'Prep',
        dish: r.title,
        detail: `Mise en place & active prep (${r.prepTime} mins): ${r.steps[0] || 'Measure and prep ingredients.'}`
      });
    }
    if (r.cookTime > 0) {
      timelineItems.push({
        atMins: cookStart,
        timeLabel: formatClockMinutes(cookStart),
        phase: 'Cook',
        dish: r.title,
        detail: `Start cooking (${r.cookTime} mins) so it finishes right at ${formatClockMinutes(serveMins)}.`
      });
    } else {
      timelineItems.push({
        atMins: prepStart,
        timeLabel: formatClockMinutes(prepStart),
        phase: 'Chill / Mix',
        dish: r.title,
        detail: `Mix/assemble (${r.prepTime || 10} mins) and chill until serving at ${formatClockMinutes(serveMins)}.`
      });
    }
  });

  timelineItems.push({
    atMins: serveMins,
    timeLabel: formatClockMinutes(serveMins),
    phase: 'Serve',
    dish: 'All Courses Ready!',
    detail: `Plate ${selectedRecipes.map(r => r.title).join(', ')} hot for ${event.guests} guests.`
  });

  timelineItems.sort((a, b) => a.atMins - b.atMins);

  return {
    selectedRecipes,
    shoppingList: Array.from(shoppingMap.values()),
    dayBeforeTasks,
    timelineItems
  };
}

export default function App() {
  const [users, setUsers] = useState(() => loadFromStorage(STORAGE_KEYS.USERS, []));
  const [currentUserId, setCurrentUserId] = useState(() => loadFromStorage(STORAGE_KEYS.ACTIVE_USER, null));
  const [cloudRecipes, setCloudRecipes] = useState(() => loadFromStorage(STORAGE_KEYS.RECIPES, []));
  const [events, setEvents] = useState(() => loadFromStorage(STORAGE_KEYS.EVENTS, INITIAL_EVENTS));
  const [savedMap, setSavedMap] = useState(() => loadFromStorage(STORAGE_KEYS.SAVED_MAP, {}));
  const [unitSystem, setUnitSystem] = useState(() => loadFromStorage(STORAGE_KEYS.UNIT_SYS, 'us'));

  // Sync local cache
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(currentUserId)); }, [currentUserId]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(cloudRecipes)); }, [cloudRecipes]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.SAVED_MAP, JSON.stringify(savedMap)); }, [savedMap]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.UNIT_SYS, JSON.stringify(unitSystem)); }, [unitSystem]);

  // --- REAL-TIME FIREBASE FIRESTORE LISTENERS ---
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    const unsubUsers = onSnapshot(collection(db, 'users'), (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setUsers(list);
    });

    const unsubRecipes = onSnapshot(collection(db, 'recipes'), (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setCloudRecipes(list);
    });

    const unsubEvents = onSnapshot(collection(db, 'events'), (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      if (list.length > 0) setEvents(list);
    });

    return () => {
      unsubUsers();
      unsubRecipes();
      unsubEvents();
    };
  }, []);

  // Merge starter recipes with cloud/custom recipes (respecting Owner-deleted starters)
  const recipes = useMemo(() => {
    const cloudIds = new Set(cloudRecipes.map(r => r.id));
    const visibleCloud = cloudRecipes.filter(r => !r.isDeletedStarter);
    const starters = STARTER_RECIPES.filter(s => !cloudIds.has(s.id));
    return [...visibleCloud, ...starters];
  }, [cloudRecipes]);

  // Cloud persistence helpers
  const persistUser = async (userObj) => {
    setUsers(prev => {
      const exists = prev.some(u => u.id === userObj.id);
      return exists ? prev.map(u => (u.id === userObj.id ? userObj : u)) : [...prev, userObj];
    });
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'users', userObj.id), userObj, { merge: true });
    }
  };

  const removeUserRecord = async (userId) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'users', userId));
    }
  };

  const persistRecipe = async (recipeObj) => {
    setCloudRecipes(prev => {
      const exists = prev.some(r => r.id === recipeObj.id);
      return exists ? prev.map(r => (r.id === recipeObj.id ? recipeObj : r)) : [recipeObj, ...prev];
    });
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'recipes', recipeObj.id), recipeObj, { merge: true });
    }
  };

  const removeRecipeRecord = async (recipeId) => {
    setCloudRecipes(prev => prev.filter(r => r.id !== recipeId));
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'recipes', recipeId));
    }
  };

  const persistEvent = async (eventObj) => {
    setEvents(prev => {
      const exists = prev.some(e => e.id === eventObj.id);
      return exists ? prev.map(e => (e.id === eventObj.id ? eventObj : e)) : [eventObj, ...prev];
    });
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'events', eventObj.id), eventObj, { merge: true });
    }
  };

  const removeEventRecord = async (eventId) => {
    setEvents(prev => prev.filter(e => e.id !== eventId));
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'events', eventId));
    }
  };

  const currentUser = useMemo(() => {
    if (!currentUserId) return null;
    return users.find(u => u.id === currentUserId) || null;
  }, [users, currentUserId]);

  const isCurrentUserOwner = !!(currentUser && currentUser.isOwner);
  const hasExistingOwner = useMemo(() => users.some(u => u.isOwner), [users]);
  const activeRestrictions = currentUser ? (currentUser.restrictions || []) : [];

  // Navigation & Filters
  const [activeTab, setActiveTab] = useState('cookbook');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTag, setSelectedTag] = useState('All');
  const [tagManagerOpen, setTagManagerOpen] = useState(false);
  const [confirmDeleteTagName, setConfirmDeleteTagName] = useState(null);

  // Account & Auth State
  const [accountSubTab, setAccountSubTab] = useState(() => (users.length === 0 ? 'switch_recover' : 'my_profile'));
  const [authMode, setAuthMode] = useState(() => (users.length === 0 ? 'register' : 'signin'));
  const [authDisplayName, setAuthDisplayName] = useState('');
  const [authUsername, setAuthUsername] = useState('');
  const [authPin, setAuthPin] = useState('');

  // Recovery State
  const [recoveryType, setRecoveryType] = useState('pin');
  const [recDisplayName, setRecDisplayName] = useState('');
  const [recIdentifier, setRecIdentifier] = useState('');
  const [recNewPin, setRecNewPin] = useState('');
  const [recoveredResult, setRecoveredResult] = useState(null);

  // Profile Edit State
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editUsername, setEditUsername] = useState('');
  const [editPin, setEditPin] = useState('');
  const [editRestrictionsText, setEditRestrictionsText] = useState('');
  const [deleteAccountConfirmText, setDeleteAccountConfirmText] = useState('');

  // Owner Admin Portal
  const [adminPortalOpen, setAdminPortalOpen] = useState(false);
  const [adminDeleteConfirmId, setAdminDeleteConfirmId] = useState(null);
  const [adminResetUserId, setAdminResetUserId] = useState(null);
  const [adminResetUsername, setAdminResetUsername] = useState('');
  const [adminResetPin, setAdminResetPin] = useState('');

  useEffect(() => {
    if (currentUser) {
      setEditDisplayName(currentUser.name || '');
      setEditUsername(currentUser.username || '');
      setEditPin(currentUser.pin || '');
      setEditRestrictionsText((currentUser.restrictions || []).join(', '));
      setDeleteAccountConfirmText('');
    }
  }, [currentUser?.id]);

  // Auto-dismissing Toast Banner
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = (title, body, type = 'info') => {
    if (typeof body === 'string' && ['info', 'success', 'warning'].includes(body)) {
      setToastMessage({ title, body: '', type: body });
    } else {
      setToastMessage({ title, body: body || '', type });
    }
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    const handleGlobalDismiss = () => setToastMessage(null);
    const listenerDelay = setTimeout(() => {
      window.addEventListener('pointerdown', handleGlobalDismiss);
    }, 80);
    return () => {
      clearTimeout(timer);
      clearTimeout(listenerDelay);
      window.removeEventListener('pointerdown', handleGlobalDismiss);
    };
  }, [toastMessage]);

  // Recipe Modal & Cook Mode
  const [openRecipeId, setOpenRecipeId] = useState(null);
  const [customServings, setCustomServings] = useState(null);
  const [cookMode, setCookMode] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [checkedSteps, setCheckedSteps] = useState({});
  const [confirmDeleteRecipeId, setConfirmDeleteRecipeId] = useState(null);

  // Pull-down from top of recipe card to close
  const [recipeSwipeStartY, setRecipeSwipeStartY] = useState(null);
  const [recipeSwipeOffset, setRecipeSwipeOffset] = useState(0);

  const handleRecipeTouchStart = (e) => {
    if (e.currentTarget.scrollTop <= 2) {
      setRecipeSwipeStartY(e.touches[0].clientY);
    } else {
      setRecipeSwipeStartY(null);
    }
  };

  const handleRecipeTouchMove = (e) => {
    if (recipeSwipeStartY === null) return;
    if (e.currentTarget.scrollTop > 2) {
      setRecipeSwipeStartY(null);
      setRecipeSwipeOffset(0);
      return;
    }
    const deltaY = e.touches[0].clientY - recipeSwipeStartY;
    if (deltaY > 0) setRecipeSwipeOffset(Math.min(deltaY, 220));
  };

  const handleRecipeTouchEnd = () => {
    if (recipeSwipeOffset > 90) setOpenRecipeId(null);
    setRecipeSwipeStartY(null);
    setRecipeSwipeOffset(0);
  };

  // AI Coach Modal
  const [aiCoachRecipeId, setAiCoachRecipeId] = useState(null);
  const [aiCoachInput, setAiCoachInput] = useState('');
  const [aiCoachResponse, setAiCoachResponse] = useState(null);
  const [isCoaching, setIsCoaching] = useState(false);

  // Create / Edit Recipe State
  const [editingRecipeId, setEditingRecipeId] = useState(null);
  const [createMode, setCreateMode] = useState('ai');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiCategory, setAiCategory] = useState('Mains');
  const [isGenerating, setIsGenerating] = useState(false);

  // Doc Upload State
  const [docRawText, setDocRawText] = useState('');
  const [docFileName, setDocFileName] = useState('');
  const [isParsingDoc, setIsParsingDoc] = useState(false);
  const [parsingStageText, setParsingStageText] = useState('Reading document...');

  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] = useState('Mains');
  const [draftTags, setDraftTags] = useState([]);
  const [draftTagInput, setDraftTagInput] = useState('');
  const [draftServings, setDraftServings] = useState(4);
  const [draftPrep, setDraftPrep] = useState(15);
  const [draftCook, setDraftCook] = useState(30);
  const [draftAdvancePrep, setDraftAdvancePrep] = useState('');
  const [draftNotes, setDraftNotes] = useState('');
  const [draftImage, setDraftImage] = useState('');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [draftShareCommunity, setDraftShareCommunity] = useState(false);
  const [draftIngredients, setDraftIngredients] = useState([{ name: '', usQty: 1, usUnit: 'cup', grams: 120 }]);
  const [draftSteps, setDraftSteps] = useState(['']);

  // Events State
  const [showEventBuilder, setShowEventBuilder] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null);
  const [evtTitle, setEvtTitle] = useState('');
  const [evtDate, setEvtDate] = useState('Sunday');
  const [evtTime, setEvtTime] = useState('18:00');
  const [evtGuests, setEvtGuests] = useState(8);
  const [evtRecipeIds, setEvtRecipeIds] = useState([]);
  const [evtSearchQuery, setEvtSearchQuery] = useState('');
  const [openEventId, setOpenEventId] = useState(null);
  const [eventDetailTab, setEventDetailTab] = useState('timeline');
  const [checkedEventSteps, setCheckedEventSteps] = useState({});
  const [checkedEventShopping, setCheckedEventShopping] = useState({});
  const [confirmDeleteEventId, setConfirmDeleteEventId] = useState(null);

  // Screen Wake Lock in Cook Mode
  useEffect(() => {
    let wakeLock = null;
    async function requestWakeLock() {
      if (cookMode && 'wakeLock' in navigator) {
        try {
          wakeLock = await navigator.wakeLock.request('screen');
        } catch (err) {}
      }
    }
    requestWakeLock();
    return () => {
      if (wakeLock) wakeLock.release().catch(() => {});
    };
  }, [cookMode]);

  const myCookbookRecipes = useMemo(() => {
    const list = !currentUser
      ? recipes.filter(r => r.isStarter)
      : recipes.filter(r => {
          const userSavedIds = currentUser.savedRecipeIds || savedMap[currentUser.id] || [];
          return r.isStarter || r.authorId === currentUser.id || userSavedIds.includes(r.id);
        });
    return [...list].sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }));
  }, [recipes, currentUser, savedMap]);

  const communityRecipes = useMemo(() => {
    return recipes
      .filter(r => r.isCommunity && !r.isStarter)
      .sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }));
  }, [recipes]);

  const myEvents = useMemo(() => {
    const activeOwnerKey = currentUser ? currentUser.id : 'guest';
    return events.filter(ev => ev.ownerId === activeOwnerKey || ev.ownerId === 'guest');
  }, [events, currentUser]);

  const allTagsDirectory = useMemo(() => {
    const sourceList = activeTab === 'community' ? communityRecipes : myCookbookRecipes;
    const map = new Map();
    sourceList.forEach(r => {
      (r.tags || []).forEach(t => {
        const clean = t.trim();
        if (!clean) return;
        const key = clean.toLowerCase();
        if (map.has(key)) map.get(key).count += 1;
        else map.set(key, { name: clean, count: 1 });
      });
    });
    return Array.from(map.values()).sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
    );
  }, [activeTab, communityRecipes, myCookbookRecipes]);

  const availableTags = useMemo(() => ['All', ...allTagsDirectory.map(t => t.name)], [allTagsDirectory]);

  const handleDeleteTagGlobally = async (tagToDelete) => {
    const lowerTarget = tagToDelete.toLowerCase();
    const affected = recipes.filter(
      r => r.tags && r.tags.some(t => t.toLowerCase() === lowerTarget)
    );
    for (const r of affected) {
      await persistRecipe({
        ...r,
        tags: r.tags.filter(t => t.toLowerCase() !== lowerTarget)
      });
    }
    if (selectedTag.toLowerCase() === lowerTarget) setSelectedTag('All');
    setConfirmDeleteTagName(null);
    showToast(`Deleted #${tagToDelete}`, 'Removed from recipes.', 'info');
  };

  const filterList = (list) => {
    return list.filter(r => {
      const matchesCat = selectedCategory === 'All' || r.category === selectedCategory;
      const matchesTag =
        selectedTag === 'All' ||
        (r.tags && r.tags.some(t => t.toLowerCase() === selectedTag.toLowerCase()));
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.authorName.toLowerCase().includes(q) ||
        (r.tags && r.tags.some(t => t.toLowerCase().includes(q))) ||
        r.ingredients.some(i => i.name.toLowerCase().includes(q));
      return matchesCat && matchesTag && matchesSearch;
    });
  };

  const openRecipe = recipes.find(r => r.id === openRecipeId) || null;
  const aiCoachRecipe = recipes.find(r => r.id === aiCoachRecipeId) || null;
  const openEvent = events.find(e => e.id === openEventId) || null;

  // --- ACCOUNT HANDLERS ---
  const handleRegisterNewProfile = async (e) => {
    e.preventDefault();
    const cleanName = authDisplayName.trim();
    const cleanUsername = authUsername.trim().toLowerCase().replace(/\s+/g, '');
    const cleanPin = authPin.trim();
    if (!cleanName || !cleanUsername || cleanPin.length !== 4) {
      showToast('Missing Info', 'Enter a Display Name, Username, and 4-Digit PIN.', 'warning');
      return;
    }
    if (users.some(u => u.username.toLowerCase() === cleanUsername)) {
      showToast('Username Taken', 'Choose a different username.', 'warning');
      return;
    }
    const isFirstEverAccount = users.length === 0;
    const newUser = {
      id: 'u_' + Date.now(),
      name: cleanName,
      username: cleanUsername,
      pin: cleanPin,
      avatar: isFirstEverAccount ? '👑' : '👨‍🍳',
      isOwner: isFirstEverAccount,
      isAdmin: isFirstEverAccount,
      restrictions: [],
      savedRecipeIds: []
    };
    await persistUser(newUser);
    setCurrentUserId(newUser.id);
    setAuthDisplayName('');
    setAuthUsername('');
    setAuthPin('');
    setAccountSubTab('my_profile');
    showToast(
      isFirstEverAccount
        ? `Welcome ${cleanName}! You are the App Owner.`
        : `Welcome ${cleanName}! Private account created.`,
      'success'
    );
  };

  const handleSwitchOrRecoverSignIn = (e) => {
    e.preventDefault();
    const cleanUsername = authUsername.trim().toLowerCase();
    const cleanPin = authPin.trim();
    const found = users.find(u => u.username.toLowerCase() === cleanUsername && u.pin === cleanPin);
    if (!found) {
      showToast('Invalid Login', 'No account matched that Username + 4-Digit PIN.', 'warning');
      return;
    }
    setCurrentUserId(found.id);
    setAuthUsername('');
    setAuthPin('');
    setAccountSubTab('my_profile');
    showToast(`Signed in as ${found.name}!`, 'success');
  };

  const handleAccountRecovery = async (e) => {
    e.preventDefault();
    const cleanName = recDisplayName.trim().toLowerCase();
    const cleanId = recIdentifier.trim().toLowerCase();

    if (!cleanName || !cleanId) {
      showToast('Missing Details', 'Please fill out all fields to verify your account.', 'warning');
      return;
    }

    if (recoveryType === 'pin') {
      const cleanNew = recNewPin.trim();
      if (cleanNew.length !== 4) {
        showToast('Invalid PIN', 'Enter a new 4-digit PIN.', 'warning');
        return;
      }
      const matchedUser = users.find(
        u => u.name.trim().toLowerCase() === cleanName && u.username.toLowerCase() === cleanId
      );
      if (!matchedUser) {
        showToast('No Match Found', 'Display Name and Username did not match any account.', 'warning');
        return;
      }
      await persistUser({ ...matchedUser, pin: cleanNew });
      setCurrentUserId(matchedUser.id);
      setRecDisplayName('');
      setRecIdentifier('');
      setRecNewPin('');
      setRecoveredResult(null);
      setAccountSubTab('my_profile');
      showToast('PIN Reset!', `You are now signed in as ${matchedUser.name}.`, 'success');
    } else {
      const matchedUser = users.find(
        u => u.name.trim().toLowerCase() === cleanName && u.pin === cleanId
      );
      if (!matchedUser) {
        setRecoveredResult(null);
        showToast('No Match Found', 'Display Name and 4-Digit PIN did not match any account.', 'warning');
        return;
      }
      setRecoveredResult(matchedUser);
      showToast('Username Found!', `Your username is @${matchedUser.username}`, 'success');
    }
  };

  const handleOwnerResetUserLogin = async (e) => {
    e.preventDefault();
    if (!isCurrentUserOwner || !adminResetUserId) return;
    const cleanUser = adminResetUsername.trim().toLowerCase().replace(/\s+/g, '');
    const cleanPin = adminResetPin.trim();

    if (!cleanUser || cleanPin.length !== 4) {
      showToast('Invalid Credentials', 'Enter a valid username and 4-digit PIN.', 'warning');
      return;
    }
    if (users.some(u => u.id !== adminResetUserId && u.username.toLowerCase() === cleanUser)) {
      showToast('Username Taken', 'Another family member already uses that username.', 'warning');
      return;
    }

    const targetUser = users.find(u => u.id === adminResetUserId);
    if (targetUser) {
      await persistUser({ ...targetUser, username: cleanUser, pin: cleanPin });
    }
    setAdminResetUserId(null);
    setAdminResetUsername('');
    setAdminResetPin('');
    showToast('Login Updated', `${targetUser?.name || 'User'}’s username/PIN was updated.`, 'success');
  };

  const handleSaveProfileChanges = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const cleanName = editDisplayName.trim() || currentUser.name;
    const cleanUser = editUsername.trim().toLowerCase().replace(/\s+/g, '') || currentUser.username;
    const cleanPin = editPin.trim().length === 4 ? editPin.trim() : currentUser.pin;

    if (users.some(u => u.id !== currentUser.id && u.username.toLowerCase() === cleanUser)) {
      showToast('Username Taken', 'That username is already in use.', 'warning');
      return;
    }

    const parsedRestrictions = editRestrictionsText
      .split(',')
      .map(s => s.trim().toLowerCase())
      .filter(Boolean);

    await persistUser({
      ...currentUser,
      name: cleanName,
      username: cleanUser,
      pin: cleanPin,
      restrictions: parsedRestrictions
    });
    showToast('Profile Saved!', 'Your settings and dietary exclusions are synced.', 'success');
  };

  const handleClaimOwnership = async () => {
    if (!currentUser || hasExistingOwner) return;
    await persistUser({ ...currentUser, isOwner: true, isAdmin: true, avatar: '👑' });
    showToast('App Ownership Claimed!', 'The Admin Portal Crown icon is now unlocked in the header.', 'success');
  };

  const handleSignOutToGuest = () => {
    setCurrentUserId(null);
    setAdminPortalOpen(false);
    setAccountSubTab('switch_recover');
    showToast('Signed Out', 'You are now in a blank Guest Session.', 'info');
  };

  const handleDeleteMyAccount = async () => {
    if (!currentUser) return;
    if (deleteAccountConfirmText.trim().toUpperCase() !== 'DELETE') {
      showToast('Confirmation Required', 'Type DELETE in the box to permanently remove your account.', 'warning');
      return;
    }
    const deletedId = currentUser.id;
    const deletedName = currentUser.name;

    await removeUserRecord(deletedId);
    for (const r of cloudRecipes.filter(r => r.authorId === deletedId)) {
      await removeRecipeRecord(r.id);
    }
    for (const ev of events.filter(ev => ev.ownerId === deletedId)) {
      await removeEventRecord(ev.id);
    }

    setCurrentUserId(null);
    setDeleteAccountConfirmText('');
    setAccountSubTab('switch_recover');
    setAuthMode('register');
    showToast('Account Deleted', `${deletedName}’s account was permanently removed.`, 'info');
  };

  const handleToggleUserAdmin = async (targetUserId) => {
    if (!isCurrentUserOwner) return;
    const target = users.find(u => u.id === targetUserId);
    if (target && !target.isOwner) {
      await persistUser({ ...target, isAdmin: !target.isAdmin });
    }
  };

  const handleOwnerDeleteUserAccount = async (targetUserId) => {
    if (!isCurrentUserOwner || targetUserId === currentUser.id) return;
    const target = users.find(u => u.id === targetUserId);
    await removeUserRecord(targetUserId);
    for (const r of cloudRecipes.filter(r => r.authorId === targetUserId)) {
      await removeRecipeRecord(r.id);
    }
    setAdminDeleteConfirmId(null);
    showToast('Account Removed', `${target?.name || 'User'}’s account was deleted by Owner.`, 'info');
  };

  // --- RECIPE & AI HANDLERS ---
  const handleOpenRecipe = (recipe) => {
    setOpenRecipeId(recipe.id);
    setCustomServings(recipe.baseServings);
    setCookMode(false);
    setCheckedIngredients({});
    setCheckedSteps({});
    setConfirmDeleteRecipeId(null);
  };

  const handleOpenAICoach = (e, recipe) => {
    e.stopPropagation();
    setAiCoachRecipeId(recipe.id);
    const matches = findRestrictedMatches(recipe.ingredients, activeRestrictions);
    if (matches.length > 0) {
      const defaultPrompt = `Substitute my restricted ingredients (${matches.join(', ')})`;
      setAiCoachInput(defaultPrompt);
      handleRunAICoach(defaultPrompt, recipe);
    } else {
      setAiCoachInput('');
      setAiCoachResponse(null);
    }
  };

  const handleRunAICoach = async (customQ, targetRecipeOverride) => {
    const targetRecipe = targetRecipeOverride || aiCoachRecipe;
    const queryToUse = customQ || aiCoachInput;
    if (!queryToUse.trim() || !targetRecipe) return;
    setAiCoachInput(queryToUse);
    setIsCoaching(true);
    try {
      const res = await fetch('/api/ai-chef', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'coach',
          recipe: targetRecipe,
          userQuery: queryToUse,
          restrictions: activeRestrictions
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Server error (${res.status})`);
      }
      setAiCoachResponse({
        summary: data.summary || 'Here are my substitution suggestions:',
        swaps: Array.isArray(data.swaps) ? data.swaps : []
      });
    } catch (err) {
      const fallback = getAICoachSuggestion(targetRecipe, queryToUse, activeRestrictions);
      setAiCoachResponse({
        ...fallback,
        summary: `⚠️ AI Connection Note (${err.message}): Make sure api/ai-chef.js is in your root /api folder and GEMINI_API_KEY is set in Vercel.`
      });
    } finally {
      setIsCoaching(false);
    }
  };
  
  const handleApplyAISwap = async (swap) => {
    if (!aiCoachRecipe) return;
    const applySwapToList = (ingredientsList) =>
      ingredientsList.map(ing => {
        if (ing.name.toLowerCase().includes(swap.originalMatch.toLowerCase())) {
          return {
            name: swap.replacementName,
            usQty: swap.usQty,
            usUnit: swap.usUnit,
            grams: swap.grams
          };
        }
        return ing;
      });

    const isUserOwnedPrivateOrCustom =
      currentUser && aiCoachRecipe.authorId === currentUser.id && !aiCoachRecipe.isStarter;

    if (isUserOwnedPrivateOrCustom) {
      await persistRecipe({ ...aiCoachRecipe, ingredients: applySwapToList(aiCoachRecipe.ingredients) });
      setAiCoachResponse(prev => ({
        ...prev,
        summary: `✅ Updated "${aiCoachRecipe.title}" with ${swap.replacementName}!`
      }));
      showToast('Recipe Updated', `Swapped in ${swap.replacementName}.`, 'success');
    } else if (currentUser) {
      const forkedRecipe = {
        ...aiCoachRecipe,
        id: 'rec_' + Date.now(),
        title: `${aiCoachRecipe.title} (Custom)`,
        authorId: currentUser.id,
        authorName: currentUser.name,
        isStarter: false,
        isCommunity: false,
        ingredients: applySwapToList(aiCoachRecipe.ingredients)
      };
      await persistRecipe(forkedRecipe);
      setOpenRecipeId(forkedRecipe.id);
      setAiCoachRecipeId(forkedRecipe.id);
      setAiCoachResponse(prev => ({
        ...prev,
        summary: `✅ Saved a private copy "${forkedRecipe.title}" with ${swap.replacementName}!`
      }));
      showToast('Saved Custom Copy', 'Original community recipe remains unchanged.', 'success');
    } else {
      showToast('Sign In Required', 'Sign in on the Profile tab to save customized recipes.', 'warning');
    }
  };

  const handleToggleCommunityShare = async (recipeId) => {
    const target = recipes.find(r => r.id === recipeId);
    if (target) {
      await persistRecipe({ ...target, isCommunity: !target.isCommunity });
    }
  };

  const handleSaveCommunityRecipe = async (recipe) => {
    if (!currentUser) {
      showToast('Sign In Required', 'Sign in on the Profile tab to save community recipes.', 'warning');
      setActiveTab('profile');
      return;
    }
    const currentSaved = currentUser.savedRecipeIds || savedMap[currentUser.id] || [];
    const alreadySaved = currentSaved.includes(recipe.id);
    const matches = findRestrictedMatches(recipe.ingredients, activeRestrictions);

    const nextSaved = alreadySaved
      ? currentSaved.filter(id => id !== recipe.id)
      : [...currentSaved, recipe.id];

    setSavedMap(prev => ({ ...prev, [currentUser.id]: nextSaved }));
    await persistUser({ ...currentUser, savedRecipeIds: nextSaved });

    if (alreadySaved) {
      showToast('Removed from Cookbook', `"${recipe.title}" removed from your list.`, 'info');
    } else if (matches.length > 0) {
      showToast(
        '⚠️ Dietary Restriction Alert!',
        `Contains ${matches.join(', ')}. Tap ✨ AI Sous-Chef on the card to swap them out!`,
        'warning'
      );
    } else {
      showToast('Saved to Cookbook', `"${recipe.title}" added to ${currentUser.name}’s cookbook.`, 'success');
    }
  };

  const handleCopyText = (text, label = 'Shopping List') => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(`${label} Copied`, 'Copied to your clipboard.', 'success');
    } catch (err) {
      showToast('Copy Failed', 'Could not access clipboard.', 'warning');
    }
    document.body.removeChild(textarea);
  };

  const handleGenerateWithAI = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai-chef', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'prompt',
          promptText: aiPrompt,
          category: aiCategory,
          restrictions: activeRestrictions
        })
      });
      const generated = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(generated.error || `HTTP ${res.status}`);
      const fallback = buildFallbackPantryRecipe(aiPrompt, aiCategory, activeRestrictions);

      setDraftTitle(generated.title || fallback.title);
      setDraftCategory(generated.category || aiCategory);
      setDraftTags(Array.isArray(generated.tags) ? generated.tags : fallback.tags);
      setDraftTagInput('');
      setDraftServings(generated.baseServings || 4);
      setDraftPrep(generated.prepTime || 15);
      setDraftCook(generated.cookTime || 25);
      setDraftAdvancePrep(generated.advancePrepHint || '');
      setDraftNotes(generated.notes || fallback.notes);
      setDraftImage(fallback.image);
      setDraftIngredients(generated.ingredients || fallback.ingredients);
      setDraftSteps(generated.steps || fallback.steps);
      setCreateMode('manual');
      showToast('AI Recipe Created', 'Review or tweak your custom recipe below, then hit Save!', 'success');
    } catch (err) {
      const fallback = buildFallbackPantryRecipe(aiPrompt, aiCategory, activeRestrictions);
      setDraftTitle(fallback.title);
      setDraftCategory(fallback.category);
      setDraftTags(fallback.tags || []);
      setDraftTagInput('');
      setDraftServings(fallback.baseServings);
      setDraftPrep(fallback.prepTime);
      setDraftCook(fallback.cookTime);
      setDraftAdvancePrep(fallback.advancePrepHint || '');
      setDraftNotes(fallback.notes);
      setDraftImage(fallback.image || '');
      setDraftIngredients(fallback.ingredients);
      setDraftSteps(fallback.steps);
      setCreateMode('manual');
      showToast('Offline Recipe Fallback Used', `API note: ${(err?.message || 'Offline').slice(0, 120)}`, 'warning');
    } finally {
      setIsGenerating(false);
    }
  };

  const parseDocumentLocally = (rawText, fileNameHint) => {
    const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const title =
      lines[0]?.replace(/^#+\s*/, '').slice(0, 80) ||
      (fileNameHint ? fileNameHint.replace(/\.[^.]+$/, '') : 'Imported Document Recipe');
    const ingredients = [];
    const steps = [];
    let section = 'auto';
    const unitRegex = /^(\d+(?:[./]\d+)?(?:\s+\d+\/\d+)?)\s*(cups?|tbsp|tablespoons?|tsp|teaspoons?|lbs?|pounds?|oz|ounces?|grams?|g|kg|ml|cloves?|cans?|slices?|pieces?|sticks?)\b\s*(.*)$/i;
    const unitGramsMap = {
      cup: 240, cups: 240, tbsp: 15, tablespoon: 15, tablespoons: 15,
      tsp: 5, teaspoon: 5, teaspoons: 5, lb: 454, lbs: 454, pound: 454, pounds: 454,
      oz: 28, ounce: 28, ounces: 28, g: 1, gram: 1, grams: 1, kg: 1000,
      clove: 3, cloves: 3, stick: 113, sticks: 113
    };

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      if (/^ingredients?:?$/i.test(line)) { section = 'ingredients'; continue; }
      if (/^(instructions?|directions?|steps?|method|preparation):?$/i.test(line)) { section = 'steps'; continue; }
      if (/^(prep(\s*time)?|cook(\s*time)?|total(\s*time)?|ready\s*in|serving\s*size|yield|servings|calories|author|course|cuisine)\s*:.*$/i.test(line)) {
        continue;
      }
      const cleanedLine = line.replace(/^[-•*]\s*/, '');
      const match = cleanedLine.match(unitRegex);
      if (section === 'ingredients' || (section === 'auto' && match)) {
        if (match) {
          const qtyVal = parseFloat(match[1]) || 1;
          const unitStr = match[2].toLowerCase();
          const nameStr = match[3] || cleanedLine;
          const estGrams = Math.round(qtyVal * (unitGramsMap[unitStr] || 100));
          ingredients.push({ name: nameStr, usQty: qtyVal, usUnit: unitStr, grams: estGrams });
        } else {
          ingredients.push({ name: cleanedLine, usQty: 1, usUnit: 'item', grams: 100 });
        }
      } else {
        const stepText = line.replace(/^\d+[.)]\s*/, '');
        if (stepText.length > 3) steps.push(stepText);
      }
    }

    return {
      title,
      category: 'Mains',
      tags: ['Imported'],
      baseServings: 4,
      prepTime: 15,
      cookTime: 30,
      advancePrepHint: 'Prep and measure ingredients ahead of time.',
      notes: `A classic homemade dish (${title}) imported from ${fileNameHint || 'your document'}.`,
      ingredients: ingredients.length ? ingredients : [{ name: 'See imported notes', usQty: 1, usUnit: 'batch', grams: 250 }],
      steps: steps.length ? steps : ['Follow imported preparation steps.']
    };
  };

  const parseDocumentWithAI = async (rawText, fileNameHint) => {
    if (!rawText || !rawText.trim()) {
      showToast('Upload a .doc/.docx/.txt file or paste text from Google Docs first.', 'warning');
      return;
    }
    setIsParsingDoc(true);
    setParsingStageText('Reading document & identifying ingredients...');
    const t1 = setTimeout(() => setParsingStageText('Converting measurements & estimating grams...'), 900);
    const t2 = setTimeout(() => setParsingStageText('Structuring cooking steps & advance prep...'), 1900);
    try {
      const res = await fetch('/api/ai-chef', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'doc', rawText, fileNameHint })
      });
      const parsed = res.ok ? await res.json() : parseDocumentLocally(rawText, fileNameHint);

      setDraftTitle(parsed.title || 'Imported Recipe');
      setDraftCategory(parsed.category || 'Mains');
      setDraftTags(Array.isArray(parsed.tags) ? parsed.tags : []);
      setDraftTagInput('');
      setDraftServings(parsed.baseServings || 4);
      setDraftPrep(parsed.prepTime || 15);
      setDraftCook(parsed.cookTime || 30);
      setDraftAdvancePrep(parsed.advancePrepHint || '');
      setDraftNotes(parsed.notes || '');
      setDraftIngredients(parsed.ingredients || [{ name: '', usQty: 1, usUnit: 'cup', grams: 120 }]);
      setDraftSteps(parsed.steps || ['']);
      setCreateMode('manual');
      showToast('Recipe Extracted!', 'Review the imported fields below and tap Save.', 'success');
    } catch (err) {
      const fallback = parseDocumentLocally(rawText, fileNameHint);
      setDraftTitle(fallback.title);
      setDraftCategory(fallback.category);
      setDraftTags(fallback.tags);
      setDraftTagInput('');
      setDraftServings(fallback.baseServings);
      setDraftPrep(fallback.prepTime);
      setDraftCook(fallback.cookTime);
      setDraftAdvancePrep(fallback.advancePrepHint);
      setDraftNotes(fallback.notes);
      setDraftIngredients(fallback.ingredients);
      setDraftSteps(fallback.steps);
      setCreateMode('manual');
      showToast('Recipe Imported!', 'Review your parsed recipe below and tap Save.', 'success');
    } finally {
      clearTimeout(t1);
      clearTimeout(t2);
      setIsParsingDoc(false);
    }
  };

  const handleDocFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocFileName(file.name);
    setIsParsingDoc(true);
    setParsingStageText(`Opening ${file.name}...`);

    try {
      const lowerName = file.name.toLowerCase();
      let extractedText = '';

      if (lowerName.endsWith('.docx')) {
        const arrayBuffer = await file.arrayBuffer();
        extractedText = await extractDocxArrayBuffer(arrayBuffer);
      } else {
        const rawBuffer = await file.arrayBuffer();
        const decoder = new TextDecoder('utf-8', { fatal: false });
        const decoded = decoder.decode(rawBuffer);
        extractedText = decoded
          .replace(/<[^>]+>/g, ' ')
          .replace(/[^\x20-\x7E\r\n\t]/g, ' ')
          .replace(/\s{3,}/g, '\n');
      }

      setDocRawText(extractedText.trim());
      await parseDocumentWithAI(extractedText.trim(), file.name);
    } catch (err) {
      setIsParsingDoc(false);
      showToast('Could not read file. Try exporting from Google Docs as .docx or pasting the text below.', 'warning');
    } finally {
      e.target.value = '';
    }
  };

  const resetRecipeForm = () => {
    setEditingRecipeId(null);
    setDraftTitle('');
    setDraftCategory('Mains');
    setDraftTags([]);
    setDraftTagInput('');
    setDraftServings(4);
    setDraftPrep(15);
    setDraftCook(30);
    setDraftAdvancePrep('');
    setDraftNotes('');
    setDraftImage('');
    setDraftShareCommunity(false);
    setDraftIngredients([{ name: '', usQty: 1, usUnit: 'cup', grams: 120 }]);
    setDraftSteps(['']);
  };

  const handleDraftPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const compressedDataUrl = await compressDishImage(file);
      setDraftImage(compressedDataUrl);
      showToast('Photo Attached!', 'Your dish photo will save with this recipe.', 'success');
    } catch (err) {
      showToast('Photo Upload Failed', 'Try a different JPG or PNG image.', 'warning');
    } finally {
      setIsUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleDirectRecipePhotoUpdate = async (e, recipe) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!currentUser) {
      showToast('Sign In Required', 'Sign in on the Profile tab to upload your own dish photos.', 'warning');
      e.target.value = '';
      return;
    }
    try {
      const compressedDataUrl = await compressDishImage(file);
      const canEditDirectly =
        (recipe.authorId === currentUser.id && !recipe.isStarter) ||
        (recipe.isStarter && isCurrentUserOwner);

      if (canEditDirectly) {
        await persistRecipe({ ...recipe, image: compressedDataUrl });
        showToast(
          'Photo Updated!',
          recipe.isStarter ? 'Starter recipe photo updated for everyone.' : 'Your recipe photo was updated.',
          'success'
        );
      } else {
        const personalCopy = {
          ...recipe,
          id: 'rec_' + Date.now(),
          title: `${recipe.title} (My Version)`,
          authorId: currentUser.id,
          authorName: currentUser.name,
          isStarter: false,
          isCommunity: false,
          image: compressedDataUrl
        };
        await persistRecipe(personalCopy);
        setOpenRecipeId(personalCopy.id);
        showToast('Saved Personal Copy with Your Photo!', 'Original Community recipe stays untouched.', 'success');
      }
    } catch (err) {
      showToast('Photo Upload Failed', 'Could not process that image.', 'warning');
    } finally {
      e.target.value = '';
    }
  };

  const handleStartEditRecipe = (recipe) => {
    if (!currentUser) {
      showToast('Sign In Required', 'Sign in on the Profile tab to customize and save recipes.', 'warning');
      setOpenRecipeId(null);
      setActiveTab('profile');
      return;
    }
    const isDirectOwner = recipe.authorId === currentUser.id && !recipe.isStarter;

    if (isDirectOwner) {
      setEditingRecipeId(recipe.id);
      setDraftTitle(recipe.title);
      setDraftCategory(recipe.category);
      setDraftTags(Array.isArray(recipe.tags) ? [...recipe.tags] : []);
      setDraftTagInput('');
      setDraftServings(recipe.baseServings);
      setDraftPrep(recipe.prepTime);
      setDraftCook(recipe.cookTime);
      setDraftAdvancePrep(recipe.advancePrepHint || '');
      setDraftNotes(recipe.notes || '');
      setDraftImage(recipe.image || '');
      setDraftShareCommunity(!!recipe.isCommunity);
    } else {
      setEditingRecipeId(null);
      setDraftTitle(`${recipe.title} (My Version)`);
      setDraftCategory(recipe.category);
      setDraftTags(Array.isArray(recipe.tags) ? [...recipe.tags] : []);
      setDraftTagInput('');
      setDraftServings(recipe.baseServings);
      setDraftPrep(recipe.prepTime);
      setDraftCook(recipe.cookTime);
      setDraftAdvancePrep(recipe.advancePrepHint || '');
      setDraftNotes(recipe.notes || '');
      setDraftImage(recipe.image || '');
      setDraftShareCommunity(false);
      showToast('Customizing Personal Copy', 'Saving creates your own private copy without altering the original.', 'info');
    }

    setDraftIngredients(recipe.ingredients.map(i => ({ ...i })));
    setDraftSteps([...recipe.steps]);
    setCreateMode('manual');
    setOpenRecipeId(null);
    setActiveTab('create');
  };

  const handleSaveRecipeForm = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      showToast('Sign In Required', 'Sign in on the Profile tab to save recipes.', 'warning');
      setActiveTab('profile');
      return;
    }
    if (!draftTitle.trim()) return;
    const cleanIngredients = draftIngredients
      .filter(i => i.name.trim() !== '')
      .map(i => ({
        ...i,
        usQty: parseFloat(i.usQty) || 0,
        grams: parseFloat(i.grams) || 0
      }));
    const cleanSteps = draftSteps.filter(s => s.trim() !== '');
    const pendingTag = draftTagInput.trim().replace(/^#/, '');
    const finalTags =
      pendingTag && !draftTags.some(t => t.toLowerCase() === pendingTag.toLowerCase())
        ? [...draftTags, pendingTag]
        : draftTags;

    if (editingRecipeId) {
      const existing = recipes.find(r => r.id === editingRecipeId);
      await persistRecipe({
        ...(existing || {}),
        id: editingRecipeId,
        title: draftTitle.trim(),
        category: draftCategory,
        tags: finalTags,
        authorId: currentUser.id,
        authorName: currentUser.name,
        isStarter: false,
        baseServings: Number(draftServings) || 4,
        prepTime: Number(draftPrep) || 10,
        cookTime: Number(draftCook) || 20,
        advancePrepHint: draftAdvancePrep.trim(),
        notes: draftNotes.trim(),
        image:
          draftImage.trim() ||
          existing?.image ||
          'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80',
        isCommunity: draftShareCommunity,
        ingredients: cleanIngredients.length ? cleanIngredients : existing?.ingredients || [],
        steps: cleanSteps.length ? cleanSteps : existing?.steps || []
      });
      showToast('Recipe Updated!', `"${draftTitle.trim()}" changes saved.`, 'success');
    } else {
      const newRec = {
        id: 'rec_' + Date.now(),
        title: draftTitle.trim(),
        category: draftCategory,
        tags: finalTags,
        authorId: currentUser.id,
        authorName: currentUser.name,
        isStarter: false,
        isCommunity: draftShareCommunity,
        prepTime: Number(draftPrep) || 10,
        cookTime: Number(draftCook) || 20,
        baseServings: Number(draftServings) || 4,
        advancePrepHint: draftAdvancePrep.trim() || 'Prep and measure ingredients ahead of time.',
        image:
          draftImage.trim() ||
          'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80',
        notes: draftNotes.trim() || `Created by ${currentUser.name}.`,
        ingredients: cleanIngredients.length
          ? cleanIngredients
          : [{ name: 'Salt to taste', usQty: 1, usUnit: 'tsp', grams: 5 }],
        steps: cleanSteps.length ? cleanSteps : ['Prepare ingredients and cook to taste.']
      };
      await persistRecipe(newRec);
      showToast('Recipe Saved!', `"${newRec.title}" added to ${currentUser.name}’s cookbook.`, 'success');
    }

    resetRecipeForm();
    setActiveTab('cookbook');
  };

  const handleDeleteRecipe = async (recipeId) => {
    const isStarterRecipe = STARTER_RECIPES.some(s => s.id === recipeId);
    if (isStarterRecipe) {
      await persistRecipe({ id: recipeId, isDeletedStarter: true });
    } else {
      await removeRecipeRecord(recipeId);
    }
    setOpenRecipeId(null);
    setConfirmDeleteRecipeId(null);
    showToast(
      'Recipe Deleted',
      isStarterRecipe ? 'Starter recipe removed for everyone.' : 'Removed from your cookbook.',
      'info'
    );
  };

  // --- EVENT HANDLERS ---
  const resetEventForm = () => {
    setEditingEventId(null);
    setEvtTitle('');
    setEvtDate('Sunday');
    setEvtTime('18:00');
    setEvtGuests(8);
    setEvtRecipeIds([]);
  };

  const handleStartNewEvent = () => {
    resetEventForm();
    setShowEventBuilder(true);
  };

  const handleStartEditEvent = (ev) => {
    setEditingEventId(ev.id);
    setEvtTitle(ev.title);
    setEvtDate(ev.mealDate);
    setEvtTime(ev.mealTime);
    setEvtGuests(ev.guests);
    setEvtRecipeIds([...ev.recipeIds]);
    setOpenEventId(null);
    setShowEventBuilder(true);
  };

  const handleToggleRecipeInEvent = (recId) => {
    setEvtRecipeIds(prev => (prev.includes(recId) ? prev.filter(id => id !== recId) : [...prev, recId]));
  };

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    if (!evtTitle.trim() || evtRecipeIds.length === 0) {
      showToast('Select Courses', 'Enter an event name and select at least 1 recipe.', 'warning');
      return;
    }
    const ownerKey = currentUser ? currentUser.id : 'guest';
    const eventObj = {
      id: editingEventId || 'evt_' + Date.now(),
      ownerId: ownerKey,
      title: evtTitle.trim(),
      mealDate: evtDate,
      mealTime: evtTime,
      guests: Number(evtGuests) || 4,
      recipeIds: evtRecipeIds
    };
    await persistEvent(eventObj);
    if (!editingEventId) setOpenEventId(eventObj.id);
    showToast(
      editingEventId ? 'Event Updated!' : 'Event Meal Planned!',
      'Master timeline, day-before prep, and grocery list generated.',
      'success'
    );
    resetEventForm();
    setShowEventBuilder(false);
  };

  const handleDeleteEvent = async (eventId) => {
    await removeEventRecord(eventId);
    setOpenEventId(null);
    setConfirmDeleteEventId(null);
    showToast('Event Deleted', 'Event meal plan removed.', 'info');
  };

  const categories = ['All', 'Mains', 'Sides', 'Baking', 'Breakfast', 'Sauces & Rubs', 'Drinks & Cocktails'];

  return (
    <div className="min-h-screen pb-28">
      {/* TOAST BANNER */}
      {toastMessage && (
        <div className="fixed top-16 inset-x-0 z-50 px-4 pointer-events-none flex justify-center">
          <div
            onClick={() => setToastMessage(null)}
            className={`pointer-events-auto max-w-md w-full rounded-2xl p-4 shadow-xl border animate-slide-up flex items-start justify-between gap-3 cursor-pointer ${
              toastMessage.type === 'warning'
                ? 'bg-red-600 text-white border-red-700'
                : toastMessage.type === 'success'
                ? 'bg-olive text-white border-olive'
                : 'bg-espresso text-cream border-espresso'
            }`}
          >
            <div>
              <h4 className="font-bold text-sm">{toastMessage.title}</h4>
              {toastMessage.body && <p className="text-xs opacity-95 mt-0.5 leading-relaxed">{toastMessage.body}</p>}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setToastMessage(null);
              }}
              className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold shrink-0 flex items-center justify-center"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* TOP HEADER */}
      <header className="sticky top-0 z-30 bg-cream/95 backdrop-blur border-b border-borderWarm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-parchment border border-borderWarm flex items-center justify-center shadow-sm overflow-hidden">
              <BraiseBotMascot size={36} animated={false} cropped={true} uid="header_badge" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-espresso leading-tight tracking-tight flex items-center gap-1.5">
                Braise &amp; Bot
                {isFirebaseConfigured && (
                  <span className="w-2 h-2 rounded-full bg-olive" title="Cloud Sync Connected" />
                )}
              </h1>
              <p className="text-xs text-muted">Family Cookbook &amp; AI Sous-Chef</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isCurrentUserOwner && (
              <button
                onClick={() => setAdminPortalOpen(true)}
                className="w-9 h-9 rounded-full bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shadow-xs hover:bg-amber-200 transition"
                title="Chef / Admin Portal"
              >
                👑
              </button>
            )}

            <button
              onClick={() => {
                setActiveTab('profile');
                if (!currentUser) setAccountSubTab('switch_recover');
              }}
              className="flex items-center gap-2 bg-white border border-borderWarm px-3 py-1.5 rounded-xl shadow-sm hover:border-terracotta transition"
            >
              <span className="text-base">{currentUser ? currentUser.avatar : '👤'}</span>
              <span className="text-xs font-semibold text-espresso">
                {currentUser ? currentUser.name : 'Guest'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-4xl mx-auto px-4 pt-5">
        {(activeTab === 'cookbook' || activeTab === 'community') && (
          <div>
            <div className="flex flex-col sm:flex-row gap-3 mb-3">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-2.5 flex items-center justify-center pointer-events-none">
                  <SearchKitchenIcon />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search recipes, ingredients, or #tags..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-borderWarm rounded-xl text-sm focus:outline-none focus:border-terracotta"
                />
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition ${
                      selectedCategory === cat
                        ? 'bg-terracotta text-white border-terracotta'
                        : 'bg-white text-muted border-borderWarm hover:text-espresso'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {availableTags.length > 1 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmDeleteTagName(null);
                    setTagManagerOpen(true);
                  }}
                  className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-parchment text-espresso border border-borderWarm hover:border-terracotta whitespace-nowrap shrink-0 flex items-center gap-1"
                >
                  <span>🏷️</span>
                  <span>All Tags ({allTagsDirectory.length})</span>
                </button>

                {availableTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border transition ${
                      selectedTag === tag
                        ? 'bg-olive text-white border-olive shadow-xs'
                        : 'bg-white/90 text-muted border-borderWarm hover:text-espresso hover:border-olive/50'
                    }`}
                  >
                    {tag === 'All' ? 'All Tags' : `#${tag}`}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-espresso">
                  {currentUser && activeTab === 'cookbook'
                    ? `${currentUser.name}’s Cookbook`
                    : activeTab === 'cookbook'
                    ? 'Starter Family Cookbook'
                    : 'Family Community Board'}
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  {activeTab === 'cookbook'
                    ? 'Starter recipes, your private creations, and saved community dishes—listed alphabetically A–Z.'
                    : 'Dishes shared by family members (A–Z). Save any recipe to add it to your personal cookbook.'}
                </p>
              </div>
            </div>

            {filterList(activeTab === 'cookbook' ? myCookbookRecipes : communityRecipes).length === 0 ? (
              <div className="bg-white rounded-2xl border border-borderWarm p-8 text-center">
                <div className="text-3xl mb-2">🍳</div>
                <h3 className="font-display text-lg font-bold text-espresso">No matching recipes found</h3>
                <p className="text-xs text-muted mt-1">Try clearing your search filter or create a new dish with the AI Sous-Chef!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filterList(activeTab === 'cookbook' ? myCookbookRecipes : communityRecipes).map(recipe => {
                  const restrictedMatches = findRestrictedMatches(recipe.ingredients, activeRestrictions);
                  const isAuthor = currentUser && recipe.authorId === currentUser.id;
                  const isSaved = currentUser && (currentUser.savedRecipeIds || savedMap[currentUser.id] || []).includes(recipe.id);

                  return (
                    <div
                      key={recipe.id}
                      onClick={() => handleOpenRecipe(recipe)}
                      className="group bg-white rounded-2xl border border-borderWarm overflow-hidden shadow-sm hover:shadow-md hover:border-terracotta/50 transition cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-44 bg-parchment overflow-hidden">
                          <img
                            src={recipe.image}
                            alt={recipe.title}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://placehold.co/800x450/F3ECE1/2C221E?text=Braise+%26+Bot';
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          <div className="absolute top-3 left-3 flex gap-1.5">
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-cream/95 text-espresso shadow-sm">
                              {recipe.category}
                            </span>
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-espresso/85 text-cream">
                              {recipe.isStarter ? '★ Starter' : `By ${recipe.authorName}`}
                            </span>
                          </div>

                          <button
                            onClick={(e) => handleOpenAICoach(e, recipe)}
                            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-terracotta text-white flex items-center justify-center shadow-md hover:bg-terracottaDark hover:scale-105 transition"
                            title="Open AI Sous-Chef"
                          >
                            ✨
                          </button>
                        </div>

                        <div className="p-4">
                          {restrictedMatches.length > 0 && (
                            <div className="mb-2.5 px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs flex items-center justify-between gap-2">
                              <span>
                                <strong>⚠️ Dietary Alert:</strong> Contains <em>{restrictedMatches.join(', ')}</em>
                              </span>
                              <button
                                onClick={(e) => handleOpenAICoach(e, recipe)}
                                className="underline font-bold whitespace-nowrap hover:text-red-950"
                              >
                                AI Swap
                              </button>
                            </div>
                          )}

                          <h3 className="font-display text-lg font-bold text-espresso group-hover:text-terracotta transition">
                            {recipe.title}
                          </h3>
                          <p className="text-xs text-muted mt-1 line-clamp-2">{recipe.notes}</p>
                          {recipe.tags && recipe.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2.5">
                              {recipe.tags.slice(0, 4).map(t => (
                                <span
                                  key={t}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedTag(t);
                                  }}
                                  className="px-2 py-0.5 rounded-md bg-parchment text-espresso/80 text-[10px] font-bold hover:bg-oliveLight hover:text-olive transition"
                                >
                                  #{t}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="px-4 py-3 bg-parchment/50 border-t border-borderWarm flex items-center justify-between text-xs text-muted">
                        <div className="flex items-center gap-3">
                          <span>⏱ {recipe.prepTime + recipe.cookTime}m</span>
                          <span>🍽 {recipe.baseServings} servings</span>
                        </div>

                        {isAuthor && !recipe.isStarter && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleCommunityShare(recipe.id);
                                }}
                                className={`px-2.5 py-1 rounded-lg font-semibold border inline-flex items-center gap-1 transition ${
                                  recipe.isCommunity
                                    ? 'bg-oliveLight text-olive border-olive/30'
                                    : 'bg-white text-muted border-borderWarm hover:text-espresso'
                                }`}
                              >
                                {recipe.isCommunity ? (
                                  <>
                                    <SharedClocheIcon />
                                    <span>Shared</span>
                                  </>
                                ) : (
                                  <>
                                    <PrivateLockIcon />
                                    <span>Private</span>
                                  </>
                                )}
                              </button>
                            )}

                        {activeTab === 'community' && !isAuthor && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSaveCommunityRecipe(recipe);
                            }}
                            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                              isSaved
                                ? 'bg-olive text-white'
                                : 'bg-terracotta text-white hover:bg-terracottaDark'
                            }`}
                          >
                            {isSaved ? '✓ Saved' : '+ Save to Mine'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* EVENTS TAB */}
        {activeTab === 'events' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-bold text-espresso">Event Meal Planner</h2>
                <p className="text-xs text-muted mt-0.5">
                  Combine multiple dishes into one guest-scaled shopping list, day-before prep guide, and reverse-scheduled timeline.
                </p>
              </div>
              <button
                onClick={() => (showEventBuilder ? setShowEventBuilder(false) : handleStartNewEvent())}
                className="px-4 py-2.5 rounded-xl bg-terracotta text-white text-xs font-bold shadow-sm hover:bg-terracottaDark transition"
              >
                {showEventBuilder ? '✕ Close Planner' : '+ Plan Event Meal'}
              </button>
            </div>

            {showEventBuilder && (
              <form onSubmit={handleSaveEvent} className="bg-white rounded-2xl border border-borderWarm p-5 shadow-sm space-y-4 animate-slide-up">
                <h3 className="font-display text-lg font-bold text-espresso">
                  {editingEventId ? 'Edit Event Meal' : 'Build New Event Meal'}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">Event / Dinner Name</label>
                    <input
                      required
                      type="text"
                      value={evtTitle}
                      onChange={e => setEvtTitle(e.target.value)}
                      placeholder="e.g., Sunday Family Fried Chicken Dinner"
                      className="w-full px-3 py-2 rounded-xl border border-borderWarm text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-muted mb-1">Day / Date</label>
                      <input
                        type="text"
                        value={evtDate}
                        onChange={e => setEvtDate(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl border border-borderWarm text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-muted mb-1">Serve Time</label>
                      <input
                        type="time"
                        value={evtTime}
                        onChange={e => setEvtTime(e.target.value)}
                        className="w-full px-2 py-2 rounded-xl border border-borderWarm text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-muted mb-1">Guests</label>
                      <input
                        type="number"
                        min="1"
                        value={evtGuests}
                        onChange={e => setEvtGuests(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl border border-borderWarm text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <label className="text-xs font-bold text-muted">
                      Select Courses from Cookbook ({evtRecipeIds.length} selected)
                    </label>
                    <div className="relative w-full sm:w-64">
                      <span className="absolute left-3 top-2 flex items-center justify-center pointer-events-none">
                        <SearchKitchenIcon />
                      </span>
                      <input
                        type="text"
                        value={evtSearchQuery}
                        onChange={e => setEvtSearchQuery(e.target.value)}
                        placeholder="Filter courses by name or tag..."
                        className="w-full pl-9 pr-7 py-1.5 rounded-xl border border-borderWarm bg-cream/50 text-xs focus:outline-none focus:border-terracotta"
                      />
                      {evtSearchQuery && (
                        <button
                          type="button"
                          onClick={() => setEvtSearchQuery('')}
                          className="absolute right-2 top-1.5 text-muted hover:text-espresso text-xs font-bold"
                          title="Clear search"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto p-1">
                    {myCookbookRecipes
                      .filter(r => {
                        const q = evtSearchQuery.toLowerCase().trim();
                        if (!q) return true;
                        return (
                          r.title.toLowerCase().includes(q) ||
                          r.category.toLowerCase().includes(q) ||
                          (r.tags && r.tags.some(t => t.toLowerCase().includes(q)))
                        );
                      })
                      .map(r => {
                        const checked = evtRecipeIds.includes(r.id);
                      return (
                        <div
                          key={r.id}
                          onClick={() => handleToggleRecipeInEvent(r.id)}
                          className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between gap-2 transition ${
                            checked
                              ? 'bg-oliveLight border-olive text-espresso font-semibold'
                              : 'bg-cream/50 border-borderWarm text-muted hover:text-espresso'
                          }`}
                        >
                          <div className="text-xs">
                            <div className="font-bold text-espresso">{r.title}</div>
                            <div className="text-[11px] opacity-80">{r.category} • Prep {r.prepTime}m + Cook {r.cookTime}m</div>
                          </div>
                          <input type="checkbox" checked={checked} onChange={() => {}} className="w-4 h-4 accent-olive" />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm hover:bg-terracotta transition"
                >
                  {editingEventId ? 'Save Updated Event Plan' : 'Generate Master Timeline & Shopping List'}
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {myEvents.map(ev => {
                const plan = buildEventMasterPlan(ev, recipes);
                return (
                  <div
                    key={ev.id}
                    onClick={() => {
                      setOpenEventId(ev.id);
                      setEventDetailTab('timeline');
                      setConfirmDeleteEventId(null);
                    }}
                    className="bg-white rounded-2xl border border-borderWarm p-5 shadow-sm hover:shadow-md hover:border-terracotta/50 transition cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-1 rounded-full bg-oliveLight text-olive text-[11px] font-bold">
                          📅 {ev.mealDate} • {formatClockMinutes(parseTimeToMinutes(ev.mealTime))}
                        </span>
                        <span className="text-xs font-bold text-espresso">👥 {ev.guests} Guests</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-espresso">{ev.title}</h3>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {plan.selectedRecipes.map(r => (
                          <span key={r.id} className="px-2.5 py-1 rounded-lg bg-parchment text-espresso text-[11px] font-semibold">
                            {r.title}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-borderWarm flex items-center justify-between text-xs font-bold text-terracotta">
                      <span>🛒 {plan.shoppingList.length} Shopping Items</span>
                      <span>Open Master Plan →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ADD / AI RECIPE TAB */}
        {activeTab === 'create' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-borderWarm p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-espresso">
                  {editingRecipeId ? 'Edit Recipe' : 'Add New Recipe'}
                </h2>
                <p className="text-xs text-muted">
                  {currentUser
                    ? `Saved privately to ${currentUser.name}’s account unless shared.`
                    : 'Sign in on the Profile tab first to save recipes to your account.'}
                </p>
              </div>
              {!editingRecipeId && (
                <div className="bg-parchment p-1 rounded-xl border border-borderWarm flex text-xs font-bold">
                  <button
                    onClick={() => setCreateMode('ai')}
                    className={`px-2.5 py-1.5 rounded-lg transition ${createMode === 'ai' ? 'bg-terracotta text-white' : 'text-muted'}`}
                  >
                    ✨ AI Chef
                  </button>
                  <button
                    onClick={() => setCreateMode('doc')}
                    className={`px-2.5 py-1.5 rounded-lg transition ${createMode === 'doc' ? 'bg-olive text-white' : 'text-muted'}`}
                  >
                    📄 Doc / Upload
                  </button>
                  <button
                    onClick={() => setCreateMode('manual')}
                    className={`px-2.5 py-1.5 rounded-lg transition ${createMode === 'manual' ? 'bg-espresso text-cream' : 'text-muted'}`}
                  >
                    ✍️ Manual
                  </button>
                </div>
              )}
            </div>

            {createMode === 'ai' && !editingRecipeId ? (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-oliveLight/70 border border-olive/20 text-xs text-espresso">
                  <strong>🛡️ Active Dietary Guardrails:</strong>{' '}
                  {activeRestrictions.length > 0
                    ? `AI Chef will strictly exclude: ${activeRestrictions.join(', ')}.`
                    : 'No dietary restrictions set in your profile.'}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    List ingredients you have on hand — or describe a dish
                  </label>
                  <textarea
                    rows="3"
                    value={aiPrompt}
                    onChange={e => setAiPrompt(e.target.value)}
                    placeholder="e.g., I have chicken thighs, rice, and frozen veggies. What can I make? — OR — Miso salmon rice bowl..."
                    className="w-full p-3 rounded-xl border border-borderWarm bg-cream/50 text-sm focus:outline-none focus:border-terracotta"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={aiCategory}
                    onChange={e => setAiCategory(e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-borderWarm bg-white text-sm font-medium"
                  >
                    <option>Mains</option>
                    <option>Sides</option>
                    <option>Baking</option>
                    <option>Breakfast</option>
                    <option>Sauces &amp; Rubs</option>
                    <option>Drinks &amp; Cocktails</option>
                  </select>
                  <button
                    onClick={handleGenerateWithAI}
                    disabled={isGenerating || !aiPrompt.trim()}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-terracotta text-white font-bold text-sm hover:bg-terracottaDark disabled:opacity-50 transition"
                  >
                    {isGenerating ? '✨ AI Sous-Chef is creating...' : '✨ Create Recipe from Ingredients'}
                  </button>
                </div>

                {isGenerating && (
                  <div className="p-6 rounded-2xl bg-parchment/85 border-2 border-terracotta/35 text-center space-y-2 animate-slide-up">
                    <div className="flex justify-center">
                      <BraiseBotMascot size={144} animated={true} cropped={false} uid="ai_chef" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-espresso">
                        Braise &amp; Bot is Warming Up &amp; Cooking...
                      </h4>
                      <p className="text-xs text-muted mt-0.5">
                        Stirring your ingredients, balancing flavors, and checking your dietary guardrails
                      </p>
                    </div>
                    <div className="w-48 mx-auto h-1.5 bg-borderWarm rounded-full overflow-hidden">
                      <div className="h-full bg-terracotta rounded-full w-2/3 animate-pulse"></div>
                    </div>
                  </div>
                )}
              </div>
            ) : createMode === 'doc' && !editingRecipeId ? (
              <div className="space-y-4">
                {isParsingDoc ? (
                  <div className="p-6 rounded-2xl bg-oliveLight/75 border-2 border-olive/35 text-center space-y-2.5 animate-slide-up">
                    <div className="flex justify-center">
                      <BraiseBotMascot size={150} animated={true} cropped={false} uid="doc_parse" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-lg text-espresso">
                        Braise &amp; Bot is Simmering Your Recipe...
                      </h4>
                      <p className="text-xs font-semibold text-olive mt-1">{parsingStageText}</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="p-4 rounded-2xl bg-oliveLight/70 border border-olive/25 space-y-2">
                      <h3 className="text-sm font-bold text-espresso">📄 Import from Google Docs or Word (.docx / .doc)</h3>
                      <p className="text-xs text-muted leading-relaxed">
                        In Google Docs, tap <strong>File → Download → Microsoft Word (.docx)</strong> and upload it below, or paste your recipe text directly.
                      </p>
                    </div>

                    <label className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-terracotta/50 bg-cream/60 hover:bg-parchment/60 cursor-pointer transition text-center">
                      <span className="text-3xl mb-1.5">📤</span>
                      <span className="text-sm font-bold text-espresso">
                        {docFileName ? `Selected: ${docFileName}` : 'Tap to Upload .docx, .doc, or .txt File'}
                      </span>
                      <input
                        type="file"
                        accept=".doc,.docx,.txt,.rtf"
                        onChange={handleDocFileUpload}
                        className="hidden"
                      />
                    </label>

                    <textarea
                      rows="5"
                      value={docRawText}
                      onChange={e => setDocRawText(e.target.value)}
                      placeholder="Or paste copied text from your Google Doc here..."
                      className="w-full p-3 rounded-xl border border-borderWarm bg-cream/40 text-xs focus:outline-none focus:border-olive"
                    />

                    <button
                      type="button"
                      onClick={() => parseDocumentWithAI(docRawText, docFileName || 'Pasted Google Doc')}
                      disabled={!docRawText.trim()}
                      className="w-full py-3 rounded-xl bg-olive text-white font-bold text-sm hover:opacity-90 disabled:opacity-50 transition"
                    >
                      ✨ Extract &amp; Create Recipe from Document
                    </button>
                  </>
                )}
              </div>
            ) : (
              <form onSubmit={handleSaveRecipeForm} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-muted mb-1">Recipe Title</label>
                    <input
                      required
                      type="text"
                      value={draftTitle}
                      onChange={e => setDraftTitle(e.target.value)}
                      placeholder="Grandma’s Sunday Pot Roast"
                      className="w-full px-3 py-2 rounded-xl border border-borderWarm text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">Category</label>
                    <select
                      value={draftCategory}
                      onChange={e => setDraftCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-borderWarm text-sm bg-white"
                    >
                      <option>Mains</option>
                      <option>Sides</option>
                      <option>Baking</option>
                      <option>Breakfast</option>
                      <option>Sauces &amp; Rubs</option>
                      <option>Drinks &amp; Cocktails</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted mb-1">Brief Meal Description</label>
                  <textarea
                    rows="2"
                    value={draftNotes}
                    onChange={e => setDraftNotes(e.target.value)}
                    placeholder="Write a quick 1–2 sentence overview of the dish, flavors, or serving tips..."
                    className="w-full px-3 py-2 rounded-xl border border-borderWarm text-xs leading-relaxed"
                  />
                </div>

                {/* Tags Editor */}
                <div className="p-3.5 rounded-2xl bg-parchment/60 border border-borderWarm space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-espresso">🏷️ Cuisine &amp; Prep Tags</label>
                    <span className="text-[11px] text-muted">Filter &amp; search later</span>
                  </div>

                  {draftTags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {draftTags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-olive text-white text-xs font-bold"
                        >
                          #{tag}
                          <button
                            type="button"
                            onClick={() => setDraftTags(draftTags.filter((_, i) => i !== idx))}
                            className="ml-0.5 text-white/80 hover:text-white font-bold"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={draftTagInput}
                      onChange={e => setDraftTagInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const clean = draftTagInput.trim().replace(/^#/, '');
                          if (clean && !draftTags.some(t => t.toLowerCase() === clean.toLowerCase())) {
                            setDraftTags([...draftTags, clean]);
                          }
                          setDraftTagInput('');
                        }
                      }}
                      placeholder="Type a tag (e.g. Japanese, Meal Prep)..."
                      className="flex-1 px-3 py-1.5 rounded-xl border border-borderWarm bg-white text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const clean = draftTagInput.trim().replace(/^#/, '');
                        if (clean && !draftTags.some(t => t.toLowerCase() === clean.toLowerCase())) {
                          setDraftTags([...draftTags, clean]);
                        }
                        setDraftTagInput('');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-espresso text-cream text-xs font-bold hover:bg-terracotta transition"
                    >
                      + Add
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {['Japanese', 'Meal Prep', 'Cajun', 'BBQ', 'Italian', 'Weeknight', 'One-Pot', 'Holiday'].map(preset => {
                      if (draftTags.some(t => t.toLowerCase() === preset.toLowerCase())) return null;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setDraftTags([...draftTags, preset])}
                          className="px-2 py-0.5 rounded-md bg-white border border-borderWarm text-[11px] font-semibold text-muted hover:text-espresso hover:border-olive transition"
                        >
                          + {preset}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">Base Servings</label>
                    <input
                      type="number"
                      min="1"
                      value={draftServings}
                      onChange={e => setDraftServings(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-borderWarm text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">Prep (mins)</label>
                    <input
                      type="number"
                      min="0"
                      value={draftPrep}
                      onChange={e => setDraftPrep(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-borderWarm text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted mb-1">
                      Cook Time ({Math.floor((Number(draftCook) || 0) / 60)}h {(Number(draftCook) || 0) % 60}m)
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="relative flex items-center">
                        <input
                          type="number"
                          min="0"
                          placeholder="0"
                          value={Math.floor((Number(draftCook) || 0) / 60) || ''}
                          onChange={e => {
                            const hrs = Math.max(0, parseInt(e.target.value, 10) || 0);
                            const remMins = (Number(draftCook) || 0) % 60;
                            setDraftCook(hrs * 60 + remMins);
                          }}
                          className="w-full pl-2.5 pr-6 py-2 rounded-xl border border-borderWarm text-sm"
                        />
                        <span className="absolute right-2 text-[11px] font-bold text-muted pointer-events-none">hr</span>
                      </div>
                      <div className="relative flex items-center">
                        <input
                          type="number"
                          min="0"
                          max="59"
                          placeholder="0"
                          value={(Number(draftCook) || 0) % 60 || ''}
                          onChange={e => {
                            const hrs = Math.floor((Number(draftCook) || 0) / 60);
                            const mins = Math.max(0, parseInt(e.target.value, 10) || 0);
                            setDraftCook(hrs * 60 + mins);
                          }}
                          className="w-full pl-2.5 pr-6 py-2 rounded-xl border border-borderWarm text-sm"
                        />
                        <span className="absolute right-2 text-[11px] font-bold text-muted pointer-events-none">m</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {[
                        { label: '30m', mins: 30 },
                        { label: '1h', mins: 60 },
                        { label: '4h', mins: 240 },
                        { label: '8h', mins: 480 }
                      ].map(preset => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setDraftCook(preset.mins)}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition ${
                            Number(draftCook) === preset.mins
                              ? 'bg-terracotta text-white border-terracotta'
                              : 'bg-parchment/70 text-muted border-borderWarm hover:text-espresso'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted mb-1">Day-Before Advance Prep Tip</label>
                  <input
                    type="text"
                    value={draftAdvancePrep}
                    onChange={e => setDraftAdvancePrep(e.target.value)}
                    placeholder="e.g., Marinate meat or chop vegetables the night before..."
                    className="w-full px-3 py-2 rounded-xl border border-borderWarm text-xs"
                  />
                </div>

                {/* Dish Photo Uploader */}
                <div className="p-3.5 rounded-2xl bg-parchment/60 border border-borderWarm space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <label className="block text-xs font-bold text-espresso">📸 Food or Drink Photo</label>
                      <p className="text-[11px] text-muted">Stays attached if you share to the Community Board.</p>
                    </div>
                    <label className="px-3 py-2 rounded-xl bg-terracotta text-white text-xs font-bold cursor-pointer hover:bg-terracottaDark transition shrink-0">
                      {isUploadingPhoto ? 'Uploading...' : draftImage ? 'Change Photo' : '+ Upload Photo'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleDraftPhotoUpload}
                        disabled={isUploadingPhoto}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {draftImage && (
                    <div className="relative rounded-xl overflow-hidden border border-borderWarm bg-white">
                      <img src={draftImage} alt="Preview" className="w-full h-40 object-cover" />
                      <button
                        type="button"
                        onClick={() => setDraftImage('')}
                        className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-espresso/85 text-white text-[11px] font-bold hover:bg-red-600 transition"
                      >
                        Remove Photo
                      </button>
                    </div>
                  )}
                </div>

                {/* Ingredients */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-muted">Ingredients (US + Grams)</label>
                    <button
                      type="button"
                      onClick={() => setDraftIngredients([...draftIngredients, { name: '', usQty: 1, usUnit: 'cup', grams: 100 }])}
                      className="text-xs font-bold text-terracotta hover:underline"
                    >
                      + Add Ingredient
                    </button>
                  </div>
                  <div className="space-y-2">
                    {draftIngredients.map((ing, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-1.5">
                        <input
                          type="text"
                          placeholder="Ingredient name"
                          value={ing.name}
                          onChange={e => {
                            const copy = [...draftIngredients];
                            copy[idx].name = e.target.value;
                            setDraftIngredients(copy);
                          }}
                          className="col-span-5 px-2.5 py-1.5 rounded-lg border border-borderWarm text-xs"
                        />
                        <input
                          type="number"
                          step="any"
                          placeholder="Qty"
                          value={ing.usQty}
                          onChange={e => {
                            const copy = [...draftIngredients];
                            copy[idx].usQty = e.target.value;
                            setDraftIngredients(copy);
                          }}
                          className="col-span-2 px-2 py-1.5 rounded-lg border border-borderWarm text-xs"
                        />
                        <input
                          type="text"
                          placeholder="Unit"
                          value={ing.usUnit}
                          onChange={e => {
                            const copy = [...draftIngredients];
                            copy[idx].usUnit = e.target.value;
                            setDraftIngredients(copy);
                          }}
                          className="col-span-2 px-2 py-1.5 rounded-lg border border-borderWarm text-xs"
                        />
                        <div className="col-span-2 relative flex items-center">
                          <input
                            type="number"
                            step="any"
                            placeholder="0"
                            value={ing.grams}
                            onChange={e => {
                              const copy = [...draftIngredients];
                              copy[idx].grams = e.target.value;
                              setDraftIngredients(copy);
                            }}
                            className="w-full pl-2 pr-5 py-1.5 rounded-lg border border-borderWarm text-xs bg-oliveLight/40 font-medium"
                          />
                          <span className="absolute right-1.5 text-[11px] font-bold text-olive pointer-events-none">g</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDraftIngredients(draftIngredients.filter((_, i) => i !== idx))}
                          className="col-span-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 text-xs font-bold flex items-center justify-center"
                          title="Remove ingredient line"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Steps */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-muted">Instructions</label>
                    <button
                      type="button"
                      onClick={() => setDraftSteps([...draftSteps, ''])}
                      className="text-xs font-bold text-terracotta hover:underline"
                    >
                      + Add Step
                    </button>
                  </div>
                  <div className="space-y-2">
                    {draftSteps.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <textarea
                          rows="2"
                          placeholder={`Step ${idx + 1}...`}
                          value={step}
                          onChange={e => {
                            const copy = [...draftSteps];
                            copy[idx] = e.target.value;
                            setDraftSteps(copy);
                          }}
                          className="flex-1 px-3 py-1.5 rounded-lg border border-borderWarm text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => setDraftSteps(draftSteps.filter((_, i) => i !== idx))}
                          className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 text-xs font-bold shrink-0 flex items-center justify-center mt-0.5"
                          title="Remove step"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-parchment/70 border border-borderWarm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draftShareCommunity}
                    onChange={e => setDraftShareCommunity(e.target.checked)}
                    className="w-4 h-4 accent-olive"
                  />
                  <span className="text-xs font-semibold text-espresso">Share to Family Community Board</span>
                </label>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm hover:bg-terracotta transition"
                >
                  {editingRecipeId ? 'Save Updated Recipe' : 'Save to My Private Cookbook'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="max-w-xl mx-auto">
            <div className="bg-white rounded-3xl border border-borderWarm p-5 sm:p-6 shadow-sm space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-espresso">Cookbook Cloud Account</h2>
                <p className="text-xs text-muted mt-0.5">
                  {currentUser
                    ? 'Your recipes and dietary exclusions are private unless shared to the Community Board.'
                    : 'Sign in or create a private profile below.'}
                </p>
              </div>

              <div className="bg-parchment p-1 rounded-2xl border border-borderWarm grid grid-cols-2 gap-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setAccountSubTab('my_profile')}
                  className={`py-2.5 rounded-xl transition ${
                    accountSubTab === 'my_profile' ? 'bg-espresso text-cream shadow-sm' : 'text-muted hover:text-espresso'
                  }`}
                >
                  My Profile
                </button>
                <button
                  type="button"
                  onClick={() => setAccountSubTab('switch_recover')}
                  className={`py-2.5 rounded-xl transition ${
                    accountSubTab === 'switch_recover' ? 'bg-espresso text-cream shadow-sm' : 'text-muted hover:text-espresso'
                  }`}
                >
                  Switch / Recover
                </button>
              </div>

              {accountSubTab === 'my_profile' && (
                !currentUser ? (
                  <div className="p-6 rounded-2xl bg-cream/70 border border-borderWarm text-center space-y-3">
                    <div className="text-3xl">🔒</div>
                    <h3 className="font-display text-lg font-bold text-espresso">No Active Account Signed In</h3>
                    <button
                      type="button"
                      onClick={() => setAccountSubTab('switch_recover')}
                      className="px-4 py-2.5 rounded-xl bg-terracotta text-white text-xs font-bold hover:bg-terracottaDark"
                    >
                      Sign In or Create Profile →
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <form onSubmit={handleSaveProfileChanges} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Display Name</label>
                        <input
                          type="text"
                          value={editDisplayName}
                          onChange={e => setEditDisplayName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm font-medium"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-muted mb-1">Username</label>
                          <input
                            type="text"
                            value={editUsername}
                            onChange={e => setEditUsername(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-muted mb-1">4-Digit PIN</label>
                          <input
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={editPin}
                            onChange={e => setEditPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm font-medium tracking-widest"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">
                          Dietary Exclusions / Allergies (Auto-sent to AI Sous-Chef)
                        </label>
                        <textarea
                          rows="2"
                          value={editRestrictionsText}
                          onChange={e => setEditRestrictionsText(e.target.value)}
                          placeholder="Comma-separated: pork, kale, collard greens, green peas..."
                          className="w-full px-3.5 py-2 rounded-xl border border-borderWarm text-xs leading-relaxed"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm hover:bg-terracotta transition"
                      >
                        Save Profile
                      </button>
                    </form>

                    {isCurrentUserOwner ? (
                      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-xs font-bold text-amber-900">👑 APP OWNER VERIFIED</div>
                          <p className="text-[11px] text-amber-800 mt-0.5">You hold exclusive ownership of Braise &amp; Bot.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAdminPortalOpen(true)}
                          className="px-3.5 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold shadow-xs hover:bg-amber-600 whitespace-nowrap"
                        >
                          Open Admin Portal
                        </button>
                      </div>
                    ) : !hasExistingOwner ? (
                      <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-xs font-bold text-amber-900">👑 APP OWNERSHIP UNCLAIMED</div>
                          <p className="text-[11px] text-amber-800 mt-0.5">Claim ownership to unlock the Admin Portal.</p>
                        </div>
                        <button
                          type="button"
                          onClick={handleClaimOwnership}
                          className="px-3.5 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold shadow-xs hover:bg-amber-600 whitespace-nowrap"
                        >
                          👑 Claim Ownership
                        </button>
                      </div>
                    ) : null}

                    <div className="pt-2 border-t border-borderWarm">
                      <button
                        type="button"
                        onClick={handleSignOutToGuest}
                        className="w-full py-2.5 rounded-xl bg-parchment text-espresso font-bold text-xs hover:bg-borderWarm transition"
                      >
                        Sign Out (Return to Blank Guest Session)
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-red-50/70 border border-red-200 space-y-2.5">
                      <h4 className="text-xs font-bold text-red-900 uppercase tracking-wider">Danger Zone</h4>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={deleteAccountConfirmText}
                          onChange={e => setDeleteAccountConfirmText(e.target.value)}
                          placeholder="Type DELETE to confirm"
                          className="flex-1 px-3 py-2 rounded-xl border border-red-200 bg-white text-xs"
                        />
                        <button
                          type="button"
                          onClick={handleDeleteMyAccount}
                          className="px-3.5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 whitespace-nowrap"
                        >
                          Delete Account
                        </button>
                      </div>
                    </div>
                  </div>
                )
              )}

              {accountSubTab === 'switch_recover' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-1.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => { setAuthMode('signin'); setRecoveredResult(null); }}
                      className={`py-2 rounded-xl border transition ${
                        authMode === 'signin' ? 'bg-terracotta text-white border-terracotta' : 'bg-cream/60 text-muted border-borderWarm'
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode('register'); setRecoveredResult(null); }}
                      className={`py-2 rounded-xl border transition ${
                        authMode === 'register' ? 'bg-terracotta text-white border-terracotta' : 'bg-cream/60 text-muted border-borderWarm'
                      }`}
                    >
                      Create Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode('recover'); setRecoveredResult(null); }}
                      className={`py-2 rounded-xl border transition ${
                        authMode === 'recover' ? 'bg-terracotta text-white border-terracotta' : 'bg-cream/60 text-muted border-borderWarm'
                      }`}
                    >
                      🔑 Forgot?
                    </button>
                  </div>

                  {authMode === 'signin' && (
                    <form onSubmit={handleSwitchOrRecoverSignIn} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Username</label>
                        <input
                          required
                          type="text"
                          value={authUsername}
                          onChange={e => setAuthUsername(e.target.value)}
                          placeholder="e.g., chef_alex"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">4-Digit PIN</label>
                        <input
                          required
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={authPin}
                          onChange={e => setAuthPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="••••"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm tracking-widest"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm hover:bg-terracotta transition"
                      >
                        Sign In to Account
                      </button>
                    </form>
                  )}

                  {authMode === 'register' && (
                    <form onSubmit={handleRegisterNewProfile} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Display Name</label>
                        <input
                          required
                          type="text"
                          value={authDisplayName}
                          onChange={e => setAuthDisplayName(e.target.value)}
                          placeholder="e.g., Chef Alex"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-muted mb-1">Choose Username</label>
                          <input
                            required
                            type="text"
                            value={authUsername}
                            onChange={e => setAuthUsername(e.target.value)}
                            placeholder="chef_alex"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-muted mb-1">Choose 4-Digit PIN</label>
                          <input
                            required
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={authPin}
                            onChange={e => setAuthPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            placeholder="1234"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm tracking-widest"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-terracotta text-white font-bold text-sm hover:bg-terracottaDark transition"
                      >
                        Create Private Account
                      </button>
                    </form>
                  )}

                  {authMode === 'recover' && (
                    <form onSubmit={handleAccountRecovery} className="space-y-3.5">
                      <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                        <button
                          type="button"
                          onClick={() => { setRecoveryType('pin'); setRecIdentifier(''); setRecNewPin(''); setRecoveredResult(null); }}
                          className={`py-2 px-3 rounded-xl border transition ${
                            recoveryType === 'pin' ? 'bg-espresso text-cream border-espresso' : 'bg-white text-muted border-borderWarm'
                          }`}
                        >
                          Reset Forgotten PIN
                        </button>
                        <button
                          type="button"
                          onClick={() => { setRecoveryType('username'); setRecIdentifier(''); setRecNewPin(''); setRecoveredResult(null); }}
                          className={`py-2 px-3 rounded-xl border transition ${
                            recoveryType === 'username' ? 'bg-espresso text-cream border-espresso' : 'bg-white text-muted border-borderWarm'
                          }`}
                        >
                          Recover Username
                        </button>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Your Display Name</label>
                        <input
                          required
                          type="text"
                          value={recDisplayName}
                          onChange={e => setRecDisplayName(e.target.value)}
                          placeholder="Enter your Display Name"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm"
                        />
                      </div>

                      {recoveryType === 'pin' ? (
                        <>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-bold text-muted mb-1">Your Username</label>
                              <input
                                required
                                type="text"
                                value={recIdentifier}
                                onChange={e => setRecIdentifier(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-muted mb-1">New 4-Digit PIN</label>
                              <input
                                required
                                type="password"
                                inputMode="numeric"
                                maxLength={4}
                                value={recNewPin}
                                onChange={e => setRecNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm tracking-widest"
                              />
                            </div>
                          </div>
                          <button type="submit" className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm">
                            Reset PIN &amp; Sign In
                          </button>
                        </>
                      ) : (
                        <>
                          <div>
                            <label className="block text-xs font-bold text-muted mb-1">Your 4-Digit PIN</label>
                            <input
                              required
                              type="password"
                              inputMode="numeric"
                              maxLength={4}
                              value={recIdentifier}
                              onChange={e => setRecIdentifier(e.target.value.replace(/\D/g, '').slice(0, 4))}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-borderWarm text-sm tracking-widest"
                            />
                          </div>
                          <button type="submit" className="w-full py-3 rounded-xl bg-espresso text-cream font-bold text-sm">
                            Find My Username
                          </button>
                          {recoveredResult && (
                            <div className="p-3.5 rounded-2xl bg-oliveLight border border-olive/30 flex items-center justify-between">
                              <div className="text-xs font-bold text-espresso">
                                Username: <span className="text-olive">@{recoveredResult.username}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setCurrentUserId(recoveredResult.id)}
                                className="px-3.5 py-2 rounded-xl bg-olive text-white text-xs font-bold"
                              >
                                Sign In →
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* OWNER ADMIN PORTAL MODAL */}
      {adminPortalOpen && isCurrentUserOwner && (
            <div
              onClick={() => {
                setAdminPortalOpen(false);
                setAdminResetUserId(null);
              }}
              className="fixed inset-0 z-50 bg-espresso/75 backdrop-blur-xs flex items-center justify-center p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-cream rounded-3xl border border-borderWarm shadow-2xl overflow-hidden animate-slide-up"
              >
            <div className="px-5 py-4 bg-espresso text-cream flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">👑</span>
                <div>
                  <h3 className="font-display font-bold text-lg leading-tight">Chef / Admin Portal</h3>
                  <p className="text-xs text-cream/75">Owner Governance • User Roles &amp; Login Recovery</p>
                </div>
              </div>
              <button
                onClick={() => { setAdminPortalOpen(false); setAdminResetUserId(null); }}
                className="w-8 h-8 rounded-full bg-white/15 text-cream font-bold hover:bg-white/25"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4">
              {users.map(u => {
                const isResettingThisUser = adminResetUserId === u.id;
                return (
                  <div key={u.id} className="p-3.5 rounded-2xl bg-white border border-borderWarm space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-base">{u.avatar}</span>
                          <span className="text-sm font-bold text-espresso">{u.name}</span>
                          {u.isOwner && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold">👑 OWNER</span>
                          )}
                        </div>
                        <div className="text-xs text-muted mt-0.5">@{u.username}</div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (isResettingThisUser) setAdminResetUserId(null);
                            else {
                              setAdminResetUserId(u.id);
                              setAdminResetUsername(u.username || '');
                              setAdminResetPin(u.pin || '');
                              setAdminDeleteConfirmId(null);
                            }
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-parchment text-espresso border border-borderWarm text-[11px] font-bold"
                        >
                          🔑 Reset Login
                        </button>

                        {!u.isOwner && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleToggleUserAdmin(u.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-white text-espresso border border-borderWarm text-[11px] font-bold"
                            >
                              {u.isAdmin ? 'Demote Admin' : 'Make Admin'}
                            </button>
                            {adminDeleteConfirmId !== u.id ? (
                              <button
                                type="button"
                                onClick={() => setAdminDeleteConfirmId(u.id)}
                                className="px-2.5 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-[11px] font-bold"
                              >
                                Delete
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleOwnerDeleteUserAccount(u.id)}
                                className="px-2.5 py-1.5 rounded-xl bg-red-600 text-white text-[11px] font-bold"
                              >
                                Confirm
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {isResettingThisUser && (
                      <form onSubmit={handleOwnerResetUserLogin} className="p-3 rounded-xl bg-parchment/80 border border-borderWarm space-y-2.5">
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            required
                            type="text"
                            value={adminResetUsername}
                            onChange={e => setAdminResetUsername(e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-borderWarm bg-white text-xs"
                          />
                          <input
                            required
                            type="text"
                            inputMode="numeric"
                            maxLength={4}
                            value={adminResetPin}
                            onChange={e => setAdminResetPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-borderWarm bg-white text-xs font-bold tracking-widest"
                          />
                        </div>
                        <button type="submit" className="w-full py-2 rounded-lg bg-olive text-white text-xs font-bold">
                          Save New Username &amp; PIN
                        </button>
                      </form>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* RECIPE DETAIL MODAL */}
      {openRecipe && (
        <div
          onClick={() => setOpenRecipeId(null)}
          className="fixed inset-0 z-40 bg-espresso/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleRecipeTouchStart}
            onTouchMove={handleRecipeTouchMove}
            onTouchEnd={handleRecipeTouchEnd}
            style={{
              transform: recipeSwipeOffset > 0 ? `translateY(${recipeSwipeOffset}px)` : undefined,
              opacity: recipeSwipeOffset > 0 ? Math.max(0.55, 1 - recipeSwipeOffset / 260) : undefined,
              transition: recipeSwipeOffset === 0 ? 'transform 0.2s ease, opacity 0.2s ease' : 'none'
            }}
            className={`w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl animate-slide-up ${
              cookMode ? 'bg-espresso text-cream' : 'bg-cream text-espresso'
            }`}
          >
            <div className="pt-2 pb-0.5 flex justify-center sm:hidden">
              <div className={`w-10 h-1 rounded-full ${cookMode ? 'bg-white/30' : 'bg-espresso/20'}`}></div>
            </div>

            <div className={`sticky top-0 z-10 px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${
              cookMode ? 'bg-espresso border-white/15' : 'bg-cream/95 border-borderWarm'
            }`}>
              <button
                onClick={() => setOpenRecipeId(null)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold border border-current/20 hover:opacity-80"
              >
                ← Back
              </button>

              <div className="flex flex-wrap items-center gap-1.5">
                {(() => {
                  const canDirectEdit = currentUser && openRecipe.authorId === currentUser.id && !openRecipe.isStarter;
                  const canDelete = (currentUser && openRecipe.authorId === currentUser.id && !openRecipe.isStarter) || isCurrentUserOwner;
                  return (
                    <>
                      {currentUser && (
                        <button
                          onClick={() => handleStartEditRecipe(openRecipe)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                            cookMode ? 'border-white/20 text-cream' : 'bg-white border-borderWarm text-espresso hover:border-terracotta'
                          }`}
                        >
                          {canDirectEdit ? '✏️ Edit' : '✏️ Customize Copy'}
                        </button>
                      )}

                      {canDelete && (
                        confirmDeleteRecipeId !== openRecipe.id ? (
                          <button
                            onClick={() => setConfirmDeleteRecipeId(openRecipe.id)}
                            className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold hover:bg-red-100"
                          >
                            🗑️ Delete
                          </button>
                        ) : (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleDeleteRecipe(openRecipe.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-red-600 text-white text-xs font-bold"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setConfirmDeleteRecipeId(null)}
                              className="px-2 py-1.5 rounded-xl bg-parchment text-espresso text-xs font-bold"
                            >
                              Cancel
                            </button>
                          </div>
                        )
                      )}
                    </>
                  );
                })()}

                <button
                  onClick={(e) => handleOpenAICoach(e, openRecipe)}
                  className="px-3 py-1.5 rounded-xl bg-terracotta text-white text-xs font-bold flex items-center gap-1 shadow-sm hover:bg-terracottaDark"
                >
                  ✨ AI Coach
                </button>

                <button
                  onClick={() => setCookMode(!cookMode)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    cookMode ? 'bg-olive text-white' : 'bg-parchment text-espresso border border-borderWarm'
                  }`}
                >
                  {cookMode ? 'Wake-Lock ON' : 'Cook Mode'}
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              {!cookMode && (
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={openRecipe.image}
                    alt={openRecipe.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x450/F3ECE1/2C221E?text=Braise+%26+Bot';
                    }}
                    className="w-full h-52 object-cover"
                  />
                  {currentUser && (
                    <label className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-espresso/85 text-cream text-xs font-bold shadow-md cursor-pointer hover:bg-terracotta transition flex items-center gap-1.5">
                      <span>Photo:</span>
                      <span>
                        {(openRecipe.authorId === currentUser.id && !openRecipe.isStarter) ||
                        (openRecipe.isStarter && isCurrentUserOwner)
                          ? 'Change Photo'
                          : 'Use My Photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleDirectRecipePhotoUpdate(e, openRecipe)}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              )}

              <div>
                <h2 className={`font-display font-bold leading-tight ${cookMode ? 'text-3xl' : 'text-2xl'}`}>
                  {openRecipe.title}
                </h2>
                <p className={`text-xs mt-1 ${cookMode ? 'text-cream/70' : 'text-muted'}`}>
                  {openRecipe.isStarter ? 'Family Starter Recipe' : `Added by ${openRecipe.authorName}`} • Prep {openRecipe.prepTime}m • Cook {openRecipe.cookTime}m
                </p>
                {openRecipe.notes && (
                  <p className={`text-sm mt-2.5 leading-relaxed ${cookMode ? 'text-cream/90' : 'text-espresso/85'}`}>
                    {openRecipe.notes}
                  </p>
                )}
                {openRecipe.tags && openRecipe.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {openRecipe.tags.map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setSelectedTag(t);
                          setOpenRecipeId(null);
                        }}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition ${
                          cookMode ? 'bg-white/15 text-cream' : 'bg-oliveLight text-olive hover:bg-olive hover:text-white'
                        }`}
                      >
                        #{t}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className={`p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                cookMode ? 'bg-white/10 border-white/15' : 'bg-white border-borderWarm'
              }`}>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider opacity-75">Servings</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCustomServings(Math.max(1, (customServings || openRecipe.baseServings) - 1))}
                      className="w-8 h-8 rounded-lg bg-terracotta text-white font-bold text-base flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-bold text-base">
                      {customServings || openRecipe.baseServings}
                    </span>
                    <button
                      onClick={() => setCustomServings((customServings || openRecipe.baseServings) + 1)}
                      className="w-8 h-8 rounded-lg bg-terracotta text-white font-bold text-base flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className={`p-1 rounded-xl border flex text-xs font-bold ${
                  cookMode ? 'bg-white/10 border-white/15' : 'bg-parchment border-borderWarm'
                }`}>
                  <button
                    onClick={() => setUnitSystem('us')}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      unitSystem === 'us' ? 'bg-terracotta text-white shadow-sm' : 'text-muted'
                    }`}
                  >
                    US Std
                  </button>
                  <button
                    onClick={() => setUnitSystem('grams')}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      unitSystem === 'grams' ? 'bg-olive text-white shadow-sm' : 'text-muted'
                    }`}
                  >
                    Grams (g)
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold mb-3">Ingredients</h3>
                <ul className="space-y-2">
                  {openRecipe.ingredients.map((ing, idx) => {
                    const ratio = (customServings || openRecipe.baseServings) / openRecipe.baseServings;
                    const scaledUs = formatNumber(ing.usQty * ratio);
                    const scaledGrams = Math.round(ing.grams * ratio);
                    const isChecked = !!checkedIngredients[idx];
                    const isRestricted = findRestrictedMatches([ing], activeRestrictions).length > 0;

                    return (
                      <li
                        key={idx}
                        onClick={() => setCheckedIngredients(prev => ({ ...prev, [idx]: !prev[idx] }))}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition ${
                          cookMode
                            ? isChecked ? 'bg-white/5 border-white/10 opacity-45 line-through text-lg' : 'bg-white/10 border-white/15 text-lg'
                            : isChecked ? 'bg-parchment/40 border-borderWarm opacity-50 line-through text-sm' : 'bg-white border-borderWarm text-sm'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input type="checkbox" checked={isChecked} onChange={() => {}} className="w-4 h-4 accent-olive" />
                          <span className={isRestricted ? 'text-red-500 font-bold' : ''}>
                            {ing.name} {isRestricted && '⚠️'}
                          </span>
                        </div>
                        <span className={`font-bold whitespace-nowrap px-2.5 py-0.5 rounded-lg ${
                          unitSystem === 'grams'
                            ? 'bg-oliveLight text-olive'
                            : cookMode ? 'bg-white/15 text-cream' : 'bg-parchment text-espresso'
                        }`}>
                          {unitSystem === 'grams' ? `${scaledGrams} g` : `${scaledUs} ${ing.usUnit}`}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold mb-3">Instructions</h3>
                <ol className="space-y-3">
                  {openRecipe.steps.map((step, idx) => {
                    const isDone = !!checkedSteps[idx];
                    return (
                      <li
                        key={idx}
                        onClick={() => setCheckedSteps(prev => ({ ...prev, [idx]: !prev[idx] }))}
                        className={`p-4 rounded-2xl border flex gap-3.5 cursor-pointer transition ${
                          cookMode
                            ? isDone ? 'bg-white/5 border-white/10 opacity-45 line-through text-xl leading-relaxed' : 'bg-white/10 border-white/20 text-xl leading-relaxed'
                            : isDone ? 'bg-parchment/40 border-borderWarm opacity-50 line-through text-sm' : 'bg-white border-borderWarm text-sm leading-relaxed'
                        }`}
                      >
                        <span className="w-7 h-7 rounded-full bg-terracotta text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EVENT MEAL PLANNER MODAL */}
      {openEvent && (() => {
        const plan = buildEventMasterPlan(openEvent, recipes);
        return (
          <div
            onClick={() => setOpenEventId(null)}
            className="fixed inset-0 z-40 bg-espresso/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-cream text-espresso shadow-2xl animate-slide-up"
            >
              <div className="sticky top-0 z-10 px-4 py-3.5 bg-cream/95 border-b border-borderWarm flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => setOpenEventId(null)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold border border-borderWarm bg-white"
                >
                  ← Events
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleStartEditEvent(openEvent)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-borderWarm text-xs font-bold"
                  >
                    ✏️ Edit
                  </button>
                  {confirmDeleteEventId !== openEvent.id ? (
                    <button
                      onClick={() => setConfirmDeleteEventId(openEvent.id)}
                      className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold"
                    >
                      🗑️ Delete
                    </button>
                  ) : (
                    <button
                      onClick={() => handleDeleteEvent(openEvent.id)}
                      className="px-2.5 py-1.5 rounded-xl bg-red-600 text-white text-xs font-bold"
                    >
                      Confirm
                    </button>
                  )}
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div>
                  <span className="px-2.5 py-1 rounded-full bg-oliveLight text-olive text-xs font-bold">
                    {openEvent.mealDate} • Dinner at {formatClockMinutes(parseTimeToMinutes(openEvent.mealTime))} • {openEvent.guests} Guests
                  </span>
                  <h2 className="font-display text-2xl font-bold text-espresso mt-2">{openEvent.title}</h2>
                </div>

                <div className="bg-parchment p-1 rounded-2xl border border-borderWarm grid grid-cols-3 gap-1 text-xs font-bold">
                  <button
                    onClick={() => setEventDetailTab('timeline')}
                    className={`py-2.5 rounded-xl transition ${eventDetailTab === 'timeline' ? 'bg-terracotta text-white' : 'text-muted'}`}
                  >
                    ⏱ Day-Of Timeline
                  </button>
                  <button
                    onClick={() => setEventDetailTab('prep')}
                    className={`py-2.5 rounded-xl transition ${eventDetailTab === 'prep' ? 'bg-olive text-white' : 'text-muted'}`}
                  >
                    📋 Day-Before Prep
                  </button>
                  <button
                    onClick={() => setEventDetailTab('shopping')}
                    className={`py-2.5 rounded-xl transition ${eventDetailTab === 'shopping' ? 'bg-espresso text-cream' : 'text-muted'}`}
                  >
                    🛒 Shopping ({plan.shoppingList.length})
                  </button>
                </div>

                {eventDetailTab === 'timeline' && (
                  <div className="space-y-3">
                    {plan.timelineItems.map((step, idx) => {
                      const key = `${openEvent.id}_t_${idx}`;
                      const done = !!checkedEventSteps[key];
                      return (
                        <div
                          key={idx}
                          onClick={() => setCheckedEventSteps(prev => ({ ...prev, [key]: !prev[key] }))}
                          className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition ${
                            done ? 'bg-parchment/40 border-borderWarm opacity-50 line-through' : 'bg-white border-borderWarm'
                          }`}
                        >
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap ${
                            step.phase === 'Serve'
                              ? 'bg-olive text-white'
                              : step.phase === 'Cook'
                              ? 'bg-terracotta text-white'
                              : 'bg-parchment text-espresso'
                          }`}>
                            {step.timeLabel}
                          </span>
                          <div className="text-xs">
                            <div className="font-bold text-espresso">{step.dish} ({step.phase})</div>
                            <div className="text-muted mt-0.5 leading-relaxed">{step.detail}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {eventDetailTab === 'prep' && (
                  <div className="space-y-3">
                    {plan.dayBeforeTasks.map((item, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-white border border-borderWarm space-y-1">
                        <div className="text-xs font-bold text-olive">✓ {item.dish}</div>
                        <p className="text-xs text-espresso leading-relaxed">{item.hint}</p>
                      </div>
                    ))}
                  </div>
                )}

                {eventDetailTab === 'shopping' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="bg-parchment p-1 rounded-xl border border-borderWarm flex text-xs font-bold">
                        <button
                          onClick={() => setUnitSystem('us')}
                          className={`px-2.5 py-1 rounded-lg ${unitSystem === 'us' ? 'bg-terracotta text-white' : 'text-muted'}`}
                        >
                          US Std
                        </button>
                        <button
                          onClick={() => setUnitSystem('grams')}
                          className={`px-2.5 py-1 rounded-lg ${unitSystem === 'grams' ? 'bg-olive text-white' : 'text-muted'}`}
                        >
                          Grams (g)
                        </button>
                      </div>
                      <button
                        onClick={() => {
                          const lines = plan.shoppingList.map(item => {
                            const qty = unitSystem === 'grams'
                              ? `${Math.round(item.grams)}g`
                              : `${formatNumber(item.usQty)} ${item.usUnit}`;
                            return `• ${qty} ${item.name}`;
                          });
                          handleCopyText(`${openEvent.title} (${openEvent.guests} guests)\n\n${lines.join('\n')}`, 'Master Grocery List');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-espresso text-cream text-xs font-bold hover:bg-terracotta"
                      >
                        📋 Copy Grocery List
                      </button>
                    </div>

                    <ul className="space-y-2">
                      {plan.shoppingList.map((item, idx) => {
                        const key = `${openEvent.id}_s_${idx}`;
                        const checked = !!checkedEventShopping[key];
                        return (
                          <li
                            key={idx}
                            onClick={() => setCheckedEventShopping(prev => ({ ...prev, [key]: !prev[key] }))}
                            className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer text-xs ${
                              checked ? 'bg-parchment/40 border-borderWarm opacity-50 line-through' : 'bg-white border-borderWarm'
                            }`}
                          >
                            <div>
                              <div className="font-bold text-espresso">{item.name}</div>
                              <div className="text-[11px] text-muted">For: {item.dishes.join(', ')}</div>
                            </div>
                            <span className="px-2.5 py-1 rounded-lg bg-parchment font-bold text-espresso whitespace-nowrap">
                              {unitSystem === 'grams' ? `${Math.round(item.grams)} g` : `${formatNumber(item.usQty)} ${item.usUnit}`}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* AI SOUS-CHEF MODAL */}
      {aiCoachRecipe && (
            <div
              onClick={() => setAiCoachRecipeId(null)}
              className="fixed inset-0 z-50 bg-espresso/70 backdrop-blur-xs flex items-center justify-center p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-cream rounded-3xl border border-borderWarm shadow-2xl overflow-hidden animate-slide-up"
              >
            <div className="px-5 py-4 bg-terracotta text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">✨</span>
                <div>
                  <h3 className="font-display font-bold text-lg leading-tight">AI Sous-Chef</h3>
                  <p className="text-xs text-white/85">Modifying: {aiCoachRecipe.title}</p>
                </div>
              </div>
              <button
                onClick={() => setAiCoachRecipeId(null)}
                className="w-8 h-8 rounded-full bg-white/20 text-white font-bold hover:bg-white/30"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => handleRunAICoach('Fix restricted ingredients for my profile')}
                  className="px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-semibold hover:bg-red-100"
                >
                  Swap restricted ingredients
                </button>
                <button
                  onClick={() => handleRunAICoach("I don't have an ingredient, what can I use instead?")}
                  className="px-3 py-1.5 rounded-full bg-white border border-borderWarm text-espresso text-xs font-semibold"
                >
                  Pantry substitute
                </button>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiCoachInput}
                  onChange={e => setAiCoachInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleRunAICoach();
                    }
                  }}
                  placeholder="Ask for any swap (e.g., 'I'm out of buttermilk' or 'Make it dairy-free')..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-borderWarm bg-white text-xs"
                />
                <button
                  onClick={() => handleRunAICoach()}
                  disabled={isCoaching || !aiCoachInput.trim()}
                  className="px-4 py-2.5 rounded-xl bg-espresso text-cream text-xs font-bold disabled:opacity-50"
                >
                  {isCoaching ? 'Thinking...' : 'Ask'}
                </button>
              </div>

              {isCoaching && (
                <div className="p-4 rounded-2xl bg-parchment/80 border border-terracotta/30 flex items-center gap-3 animate-slide-up">
                  <BraiseBotMascot size={54} animated={true} cropped={true} uid="coach_loading" />
                  <div className="text-xs">
                    <div className="font-bold text-espresso">Braise &amp; Bot is thinking...</div>
                    <div className="text-muted mt-0.5">Checking ingredients, ratios, and your dietary guardrails</div>
                  </div>
                </div>
              )}

              {!isCoaching && aiCoachResponse && (
                <div className="p-4 rounded-2xl bg-white border border-borderWarm space-y-3">
                  <p className="text-xs text-espresso leading-relaxed">{aiCoachResponse.summary}</p>
                  {aiCoachResponse.swaps && aiCoachResponse.swaps.map((swap, i) => (
                    <div key={i} className="p-3 rounded-xl bg-oliveLight/60 border border-olive/25 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold text-espresso">Swap → {swap.replacementName}</div>
                        <div className="text-[11px] text-muted mt-0.5">{swap.reason}</div>
                      </div>
                      <button
                        onClick={() => handleApplyAISwap(swap)}
                        className="px-3 py-1.5 rounded-lg bg-olive text-white text-xs font-bold whitespace-nowrap"
                      >
                        Apply Swap
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ALL TAGS DIRECTORY MODAL */}
      {tagManagerOpen && (
        <div
          onClick={() => {
            setTagManagerOpen(false);
            setConfirmDeleteTagName(null);
          }}
          className="fixed inset-0 z-50 bg-espresso/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-cream rounded-3xl border border-borderWarm shadow-2xl p-5 sm:p-6 space-y-4 animate-slide-up"
          >
            <div className="flex items-center justify-between border-b border-borderWarm pb-3">
              <div>
                <h3 className="font-display font-bold text-lg text-espresso">🏷️ All Cuisine &amp; Prep Tags (A–Z)</h3>
                <p className="text-xs text-muted">Tap any tag to filter, or delete a tag from your recipes.</p>
              </div>
              <button
                onClick={() => setTagManagerOpen(false)}
                className="w-8 h-8 rounded-full bg-parchment text-espresso font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {allTagsDirectory.map(item => {
                const isActive = selectedTag.toLowerCase() === item.name.toLowerCase();
                const isConfirming = confirmDeleteTagName === item.name;
                return (
                  <div
                    key={item.name}
                    className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 ${
                      isActive ? 'bg-oliveLight border-olive' : 'bg-white border-borderWarm'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => { setSelectedTag(item.name); setTagManagerOpen(false); }}
                      className="flex-1 min-w-0 text-left flex items-center justify-between gap-2 pr-1"
                    >
                      <span className="text-xs font-bold text-espresso truncate" title={`#${item.name}`}>
                        #{item.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-parchment text-muted text-[10px] font-bold shrink-0">
                        {item.count}
                      </span>
                    </button>

                    {!isConfirming ? (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteTagName(item.name)}
                        className="w-7 h-7 rounded-lg bg-parchment/80 hover:bg-terracotta/15 border border-borderWarm flex items-center justify-center shrink-0 transition"
                        title={`Delete #${item.name}`}
                      >
                        <TrashCanIcon size={14} />
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleDeleteTagGlobally(item.name)}
                          className="px-2 py-1 rounded-lg bg-red-600 text-white text-[10px] font-bold"
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteTagName(null)}
                          className="px-1.5 py-1 rounded-lg bg-parchment text-espresso text-[10px] font-bold"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION (Custom Warm Kitchen SVG Icons) */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-borderWarm">
        <div className="max-w-4xl mx-auto px-1 py-2 grid grid-cols-5 gap-0.5">
          <button
            onClick={() => setActiveTab('cookbook')}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-bold transition ${
              activeTab === 'cookbook' ? 'text-terracotta bg-terracotta/10' : 'text-muted hover:text-espresso'
            }`}
          >
            <CookbookNavIcon active={activeTab === 'cookbook'} />
            <span>Cookbook</span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-bold transition ${
              activeTab === 'events' ? 'text-terracotta bg-terracotta/10' : 'text-muted hover:text-espresso'
            }`}
          >
            <EventsNavIcon active={activeTab === 'events'} />
            <span>Events</span>
          </button>

          <button
            onClick={() => setActiveTab('community')}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-bold transition ${
              activeTab === 'community' ? 'text-terracotta bg-terracotta/10' : 'text-muted hover:text-espresso'
            }`}
          >
            <CommunityNavIcon active={activeTab === 'community'} />
            <span>Community</span>
          </button>

          <button
            onClick={() => {
              resetRecipeForm();
              setActiveTab('create');
            }}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-bold transition ${
              activeTab === 'create' ? 'text-terracotta bg-terracotta/10' : 'text-muted hover:text-espresso'
            }`}
          >
            <AddAiNavIcon active={activeTab === 'create'} />
            <span>+ Add / AI</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-bold transition ${
              activeTab === 'profile' ? 'text-terracotta bg-terracotta/10' : 'text-muted hover:text-espresso'
            }`}
          >
            <ProfileNavIcon active={activeTab === 'profile'} />
            <span>Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
