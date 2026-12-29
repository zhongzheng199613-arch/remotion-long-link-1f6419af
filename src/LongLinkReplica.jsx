import React from 'react';
import {Audio, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

const page = {
  background: '#f0f1ef',
  ink: '#08090a',
  line: 'rgba(43, 48, 49, 0.21)',
  yellow: '#eac900',
};

const Gear = ({size, left, top, opacity = 0.56, rotate = 0}) => (
  <div style={{position: 'absolute', left, top, width: size, height: size, opacity, filter: 'blur(5px) grayscale(.55)', transform: `rotate(${rotate}deg)`}}>
    <svg width="100%" height="100%" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="metal" cx="38%" cy="30%">
          <stop offset="0" stopColor="#f7f7f3" />
          <stop offset=".35" stopColor="#b7b7b2" />
          <stop offset=".72" stopColor="#6d6e6b" />
          <stop offset="1" stopColor="#d6d6d0" />
        </radialGradient>
      </defs>
      <g transform="translate(100 100)">
        {Array.from({length: 14}).map((_, i) => (
          <rect key={i} x="-8" y="-95" width="16" height="28" rx="3" fill="#8d8e89" transform={`rotate(${i * (360 / 14)})`} />
        ))}
        <circle r="82" fill="url(#metal)" stroke="#5c5d59" strokeWidth="4" />
        <circle r="53" fill="#b8b9b4" stroke="#62635f" strokeWidth="4" />
        <circle r="21" fill="#d9d9d3" stroke="#555650" strokeWidth="5" />
        <circle r="9" fill="#82837e" />
      </g>
    </svg>
  </div>
);

const Hand = ({left, top, scale = 1, rotate = 0, flip = false}) => (
  <div style={{position: 'absolute', left, top, width: 430 * scale, height: 122 * scale, opacity: .62, filter: 'blur(7px) grayscale(.6)', transform: `rotate(${rotate}deg) scaleX(${flip ? -1 : 1})`}}>
    <div style={{position: 'absolute', left: 44 * scale, top: 40 * scale, width: 325 * scale, height: 54 * scale, borderRadius: '48% 55% 35% 38%', background: 'linear-gradient(180deg,#d9d9d4 0%,#949590 55%,#d2d2cd 100%)', boxShadow: 'inset 0 10px 14px rgba(255,255,255,.55), 0 5px 8px rgba(35,38,37,.22)'}} />
    <div style={{position: 'absolute', left: 8 * scale, top: 50 * scale, width: 105 * scale, height: 27 * scale, borderRadius: 20 * scale, background: '#1b1c1b'}} />
    {[0,1,2].map((i) => <div key={i} style={{position: 'absolute', left: (160 + i * 60) * scale, top: (83 - i * 8) * scale, width: 82 * scale, height: 20 * scale, borderRadius: '50%', background: 'linear-gradient(180deg,#d4d4cf,#8f908b)', transform: `rotate(${-9 + i * 5}deg)`}} />)}
  </div>
);

const Background = ({children, frame}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: page.background, color: page.ink, fontFamily: 'Arial, "Microsoft YaHei", sans-serif'}}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 35%, rgba(255,255,255,.88), rgba(236,237,234,.75) 72%, rgba(219,220,216,.74))'}} />
    <div style={{position: 'absolute', left: '50%', top: 0, height: '100%', borderLeft: '2px dotted rgba(67,72,72,.22)', opacity: .75}} />
    <div style={{position: 'absolute', inset: 0, opacity: .14, backgroundImage: 'radial-gradient(rgba(0,0,0,.2) .7px, transparent .7px)', backgroundSize: '4px 4px', mixBlendMode: 'multiply'}} />
    <Gear size={180} left={30} top={390} opacity={.28} rotate={-12} />
    <Gear size={150} left={1500} top={450} opacity={.25} rotate={18} />
    <Gear size={95} left={62} top={850} opacity={.36} rotate={-22} />
    <Gear size={92} left={1700} top={830} opacity={.34} rotate={30} />
    <Hand left={-24} top={892} scale={1.14} rotate={-8} />
    <Hand left={1506} top={890} scale={1.08} rotate={8} flip />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,.06), transparent 18%, transparent 82%, rgba(0,0,0,.05))', pointerEvents: 'none'}} />
    {children}
  </div>
);

const Intro = ({frame}) => {
  const enter = interpolate(frame, [0, 18], [.72, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const leave = interpolate(frame, [56, 72], [1, 0], clamp);
  const opacity = enter * leave;
  const x = interpolate(frame, [0, 18], [-160, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const scale = interpolate(frame, [0, 22], [.84, 1], {...clamp, easing: Easing.out(Easing.back(1.4))});
  return (
    <div style={{position: 'absolute', inset: 0, opacity, transform: `translateX(${x}px) scale(${scale})`, transformOrigin: '50% 42%'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 135, textAlign: 'center', fontFamily: '"Noto Serif SC", "Songti SC", SimSun, serif', fontSize: 148, letterSpacing: -7, fontWeight: 700}}>
        长链路测试
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 314, textAlign: 'center', fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontSize: 47, letterSpacing: -1.6, color: '#b6172a', fontWeight: 600}}>
        Long link testing
      </div>
    </div>
  );
};

const TableRow = ({name, value, index, frame, highlight}) => {
  const start = 59 + index * 12;
  const reveal = interpolate(frame, [start, start + 12], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const y = interpolate(frame, [start, start + 12], [28, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const scoreOpacity = interpolate(frame, [start + 8, start + 17], [0, 1], clamp);
  const highlightProgress = highlight ? interpolate(frame, [96, 114], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  return (
    <div style={{height: 138, position: 'relative', display: 'grid', gridTemplateColumns: '700px 500px', alignItems: 'center', opacity: reveal, transform: `translateY(${y}px)`, borderBottom: `1px solid ${page.line}`}}>
      <div style={{fontSize: 67, fontWeight: 800, letterSpacing: -2, paddingLeft: 8, position: 'relative', zIndex: 2}}>{name}</div>
      <div style={{height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 28, overflow: 'hidden'}}>
        {highlight && <div style={{position: 'absolute', inset: 0, background: page.yellow, transformOrigin: 'left center', transform: `scaleX(${highlightProgress})`}} />}
        <div style={{position: 'relative', zIndex: 1, fontSize: 67, fontWeight: 800, letterSpacing: -2, opacity: scoreOpacity}}>{value}</div>
      </div>
    </div>
  );
};

const subtitles = [
  {from: 0, to: 56, text: '在这项长链路的测试里'},
  {from: 56, to: 91, text: 'K3拿了42分'},
  {from: 91, to: 163, text: '比Fable 5的35分高出了7分'},
  {from: 163, to: 181, text: '也就是说'},
  {from: 181, to: 240, text: 'K3赢的不是页面做的好不好看'},
];

const Subtitle = ({frame}) => {
  const active = subtitles.find((item) => frame >= item.from && frame < item.to) ?? subtitles[subtitles.length - 1];
  const fadeIn = interpolate(frame, [active.from, active.from + 3], [.8, 1], clamp);
  const fadeOut = interpolate(frame, [active.to - 5, active.to], [1, 0], clamp);
  return <div style={{position: 'absolute', left: 0, right: 0, bottom: 82, textAlign: 'center', color: 'rgba(255,255,255,.95)', textShadow: '0 2px 4px rgba(0,0,0,.8)', fontSize: 32, letterSpacing: 1, opacity: fadeIn * fadeOut}}>{active.text}</div>;
};

const ScoreTable = ({frame}) => {
  const show = interpolate(frame, [48, 76], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const zoom = interpolate(frame, [48, 76], [.86, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: 370, top: 270, width: 1200, opacity: show, transform: `scale(${zoom})`, transformOrigin: '50% 36%'}}>
      <div style={{fontFamily: 'Georgia, "Times New Roman", "Songti SC", serif', fontStyle: 'italic', fontSize: 62, lineHeight: 1.16, marginBottom: 24}}>SWE Marathon长链路测试</div>
      <TableRow name="Kimi K3" value="42.0" index={0} frame={frame} highlight />
      <TableRow name="Fable 5" value="35.0" index={1} frame={frame} highlight />
      <TableRow name="GPT-5.6Sol" value="39.0" index={2} frame={frame} />
    </div>
  );
};

export const LongLinkReplica = () => {
  const frame = useCurrentFrame();
  return (
    <Background frame={frame}>
      <Intro frame={frame} />
      <ScoreTable frame={frame} />
      <Subtitle frame={frame} />
      <Audio src={staticFile('audio.m4a')} volume={1} />
    </Background>
  );
};

function useCurrentFrameSafe() {
  // Kept in a tiny wrapper so the main scene reads like a timeline.
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const {useCurrentFrame} = require('remotion');
  return useCurrentFrame();
}



