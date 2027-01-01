import {AbsoluteFill, Composition, interpolate, registerRoot, useCurrentFrame} from 'remotion';

const TITLE = '我的第一次修改';
const SUBTITLE = '我添加内容';

const Video = () => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: 'clamp'});
  const subtitleOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#0b5d1e', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{color: 'white', fontSize: 90, fontFamily: 'sans-serif', opacity: titleOpacity}}>
        {TITLE}
      </div>
      <div style={{color: 'white', fontSize: 48, fontFamily: 'sans-serif', marginTop: 24, opacity: subtitleOpacity}}>
        {SUBTITLE}
      </div>
    </AbsoluteFill>
  );
};

const Root = () => (
  <Composition id="First" component={Video} durationInFrames={150} fps={30} width={1280} height={720} />
);

registerRoot(Root);
