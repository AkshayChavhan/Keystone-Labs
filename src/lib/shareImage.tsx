/* eslint-disable @next/next/no-img-element -- these render to a PNG, not a web page */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SITE } from './site';

// The picture shown when a page's link is shared on WhatsApp, Facebook, LinkedIn or X:
// the logo, a heading and a price on the left, a photo on the right. Photos are ready-cropped
// 540 × 630 JPGs in public/images/og (the image renderer can't read WebP).
export const shareImageSize = { width: 1200, height: 630 };

const dataUrl = async (file: string, type: string) =>
  `data:${type};base64,${(await readFile(join(process.cwd(), file))).toString('base64')}`;

export async function shareImage({ eyebrow, title, price, photo }: { eyebrow: string; title: string; price: string; photo: string }) {
  const [mark, picture] = await Promise.all([
    dataUrl('public/images/brand/logo-mark.png', 'image/png'),
    dataUrl(`public/images/og/${photo}`, 'image/jpeg'),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#12100e', color: '#f5f1eb' }}>
        <div style={{ width: 660, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <img src={mark} alt="" width={96} height={60} />
            <div style={{ fontSize: 32, fontWeight: 700, display: 'flex' }}>
              {SITE.shortName}
              <span style={{ color: '#a39c92', fontWeight: 400, marginLeft: 8 }}>{SITE.nameSuffix}</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#e8590c', letterSpacing: 1, textTransform: 'uppercase' }}>
              {eyebrow}
            </div>
            <div style={{ marginTop: 16, fontSize: 56, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.2 }}>{title}</div>
          </div>
          <div style={{ display: 'flex' }}>
            <div
              style={{
                display: 'flex',
                padding: '14px 26px',
                borderRadius: 999,
                background: '#e8590c',
                color: '#ffffff',
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              {price}
            </div>
          </div>
        </div>
        <img src={picture} alt="" width={540} height={630} style={{ objectFit: 'cover' }} />
      </div>
    ),
    shareImageSize,
  );
}
