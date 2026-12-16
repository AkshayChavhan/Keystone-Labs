import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/site';

export const alt = `${SITE.name}: ${SITE.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const file = await readFile(join(process.cwd(), 'public/images/brand/logo-mark.png'));
  const mark = `data:image/png;base64,${file.toString('base64')}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#12100e',
          color: '#f5f1eb',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <img src={mark} alt="" width={128} height={80} />
          <div style={{ fontSize: 40, fontWeight: 700, display: 'flex' }}>
            {SITE.shortName}<span style={{ color: '#a39c92', fontWeight: 400, marginLeft: 10 }}>{SITE.nameSuffix}</span>
          </div>
        </div>
        <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>
          {SITE.headline}
        </div>
        <div style={{ fontSize: 28, color: '#a39c92', display: 'flex' }}>
          Websites · Online stores · Software · AI chatbots
        </div>
      </div>
    ),
    size,
  );
}
