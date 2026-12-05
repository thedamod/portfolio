import React from 'react'
import { ImageResponse } from '@vercel/og'
import { socialImageHeight, socialImageWidth } from './og'
import type { OgCard } from './og-cards'
import { nightSkySvg } from './night-sky'

const sky = `data:image/svg+xml;base64,${btoa(nightSkySvg)}`

export function renderOgImage({ title, subtitle, label }: OgCard) {
  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          gap: 42,
          padding: '63px 68px',
          backgroundColor: '#080b19',
          color: '#f4f6ff',
        }}
      >
        <img
          src={sky}
          alt=""
          width={socialImageWidth}
          height={socialImageHeight}
          style={{ position: 'absolute', left: 0, top: 0 }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div
            style={{
              fontSize: title.length > 43 ? 56 : 66,
              lineHeight: 1.13,
              letterSpacing: '-0.04em',
              wordBreak: 'break-word',
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ marginTop: 13, color: '#c2d4ff', fontSize: 27 }}>{subtitle}</div>
          ) : null}
        </div>
        <div style={{ display: 'flex', paddingTop: 13, flexShrink: 0, fontSize: 26, color: '#c2d4ff' }}>
          {label}
        </div>
      </div>
    ),
    { width: socialImageWidth, height: socialImageHeight },
  )
}
