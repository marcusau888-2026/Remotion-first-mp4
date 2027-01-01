import {AbsoluteFill, Composition, Sequence, interpolate, registerRoot, useCurrentFrame} from 'remotion';

const GREEN = '#0b5d1e';
const YELLOW = '#ffe58a';
const FONT = "'Noto Sans CJK SC', 'Noto Sans SC', sans-serif";
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const appear = (frame, start) => interpolate(frame, [start, start + 12], [0, 1], clamp);

const Subtitle = ({children}) => (
  <div style={{position: 'absolute', bottom: 260, left: 80, right: 80, textAlign: 'center',
    fontSize: 46, lineHeight: 1.4, padding: '24px 30px', borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.45)'}}>
    {children}
  </div>
);

const Pain = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 90px'}}>
      {['自己看店', '没时间发帖', '请不起 agency'].map((text, i) => {
        const p = appear(frame, i * 20);
        return (
          <div key={text} style={{display: 'flex', alignItems: 'center', gap: 36, marginBottom: 50,
            padding: '60px 50px', borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.12)',
            fontSize: 72, fontWeight: 700, opacity: p, transform: `translateX(${(1 - p) * -200}px)`}}>
            <div style={{width: 36, height: 36, borderRadius: 18, backgroundColor: YELLOW}} />
            {text}
          </div>
        );
      })}
      <Subtitle>自己看店、没时间发帖、请不起 agency</Subtitle>
    </AbsoluteFill>
  );
};

const Method = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 500, left: 150}}>
        <div style={{position: 'absolute', left: 56, top: 80, width: 8, backgroundColor: YELLOW,
          height: interpolate(frame, [10, 62], [0, 520], clamp)}} />
        {['填淡时段', '推高毛利菜', '留熟客'].map((text, i) => (
          <div key={text} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 50,
            height: 160, marginBottom: 100, opacity: appear(frame, i * 25)}}>
            <div style={{width: 120, height: 120, borderRadius: 24, backgroundColor: YELLOW, color: GREEN,
              display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 64, fontWeight: 700}}>
              {i + 1}
            </div>
            <div style={{fontSize: 80, fontWeight: 700}}>{text}</div>
          </div>
        ))}
      </div>
      <Subtitle>帮 F&B 老板把社媒变成生意</Subtitle>
    </AbsoluteFill>
  );
};

const Closing = () => {
  const frame = useCurrentFrame();
  const claim = appear(frame, 66);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'center', padding: '0 110px',
        opacity: interpolate(frame, [56, 66], [1, 0], clamp)}}>
        {['有没有效？', '贵不贵？', '要不要绑约？'].map((text, i) => (
          <div key={text} style={{border: `6px solid ${YELLOW}`, borderRadius: 30, padding: '50px 0',
            marginBottom: 60, textAlign: 'center', fontSize: 80, fontWeight: 700,
            opacity: appear(frame, i * 12)}}>
            {text}
          </div>
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: claim,
        transform: `scale(${0.85 + 0.15 * claim})`}}>
        <div style={{fontSize: 120, fontWeight: 700, lineHeight: 1.5, textAlign: 'center'}}>
          先谈经营，<br />
          <span style={{color: YELLOW}}>再做内容</span>
        </div>
        <div style={{height: 10, marginTop: 50, backgroundColor: YELLOW,
          width: interpolate(frame, [78, 100], [0, 600], clamp)}} />
      </AbsoluteFill>
      <Subtitle>{frame < 66 ? '有没有效、贵不贵、要不要绑约' : '先谈经营，再做内容'}</Subtitle>
    </AbsoluteFill>
  );
};

const Video = () => (
  <AbsoluteFill style={{backgroundColor: GREEN, color: 'white', fontFamily: FONT}}>
    <Sequence durationInFrames={120}><Pain /></Sequence>
    <Sequence from={120} durationInFrames={120}><Method /></Sequence>
    <Sequence from={240} durationInFrames={120}><Closing /></Sequence>
  </AbsoluteFill>
);

const Root = () => (
  <Composition id="First" component={Video} durationInFrames={360} fps={30} width={1080} height={1920} />
);

registerRoot(Root);
