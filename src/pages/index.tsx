import dynamic from 'next/dynamic';
import Head from 'next/head';

const Piano = dynamic(() => import('../components/piano/Piano'), {
  ssr: false,
});

export function PianoPage() {
  return (
    <>
      <Head>
        <title>Piano</title>
        <meta
          name="description"
          content="An 88-key browser piano mapped to the computer keyboard, with recording in the browser."
        />
      </Head>
      <Piano />
    </>
  );
}
export default PianoPage;
