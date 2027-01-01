import {AbsoluteFill, Composition, interpolate, registerRoot, useCurrentFrame} from 'remotion';

const TITLE = '我的第一次修改';

const Video = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: '#0b5d1e', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{color: 'white', fontSize: 90, fontFamily: 'sans-serif', opacity}}>
        {TITLE}
      </div>
    </AbsoluteFill>
  );
};

const Root = () => (
  <Composition id="First" component={Video} durationInFrames={150} fps={30} width={1280} height={720} />
);

registerRoot(Root);
