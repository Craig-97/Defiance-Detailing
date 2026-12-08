import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SITE } from '~/content';

export const alt = `${SITE.name}: mobile car detailing in ${SITE.area.locality} and ${SITE.area.region}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const asset = (path: string) => readFile(join(process.cwd(), 'src/assets', path));

// Read once at module scope, so the image is rendered at build time and stays static
const [display, label, emblem] = await Promise.all([
  asset('fonts/saira-expanded-800-italic.ttf'),
  asset('fonts/saira-expanded-600.ttf'),
  asset('brand/emblem-share.png')
]);

/* The share card for every page: the emblem beside the name, tagline and area, on brand black */
const OpengraphImage = () =>
  new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 80px',
        background:
          'radial-gradient(circle at 78% 45%, rgba(160,0,245,0.38), rgba(6,6,7,0) 55%), #060607',
        color: '#f5f5f5'
      }}>
      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 640 }}>
        <div
          style={{
            fontFamily: 'Saira Label',
            fontSize: 22,
            letterSpacing: 8,
            color: '#c266ff',
            textTransform: 'uppercase'
          }}>
          {`${SITE.area.locality} & ${SITE.area.region}`}
        </div>
        <div
          style={{
            fontFamily: 'Saira Display',
            fontSize: 92,
            lineHeight: 0.95,
            marginTop: 24,
            textTransform: 'uppercase',
            display: 'flex',
            flexDirection: 'column'
          }}>
          <span>Defiance</span>
          <span style={{ color: '#a000f5' }}>Detailing</span>
        </div>
        <div style={{ fontFamily: 'Saira Label', fontSize: 30, marginTop: 32, color: '#a3a3ad' }}>
          {`Mobile car detailing. ${SITE.tagline}.`}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img */}
      <img
        src={`data:image/png;base64,${emblem.toString('base64')}`}
        width={440}
        height={363}
        alt=""
      />
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Saira Display', data: display, style: 'italic', weight: 800 },
        { name: 'Saira Label', data: label, style: 'normal', weight: 600 }
      ]
    }
  );

export default OpengraphImage;
