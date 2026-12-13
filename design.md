---
format: mmp240-design-system
version: 1
project: 4
name: Art You Haven't Met Yet
settings:
  bodyFont: Source Sans 3
  headingFont: Playfair Display
  bodyWeight: '400'
  headingWeight: '700'
  minWidth: '320'
  rootSize: '16'
  typeScale: '1.2'
  maxWidth: '1200'
  wideRootSize: '18'
  wideTypeScale: '1.333'
  lineHeight: '1.5'
  headingLineHeight: '1.15'
  h1: xxxl
  h2: xxl
  h3: xl
  h4: lg
  h5: md
  h6: sm
  role-primary-background: '@neutral-seed'
  role-primary-text: '@primary-seed'
  role-alternate-background: '@secondary-seed'
  role-alternate-text: primary-900
  space: '4'
  pageWidth: '1120'
  gridGap: '4'
  contentPadding: '4'
  sectionSpacing: '8'
  wideContentPadding: '8'
  wideSectionSpacing: '16'
  useShadow: false
  shadowPreset: light
  shadowValue: rgba(149, 157, 165, 0.2) 0px 8px 24px
  useBorder: true
  borderWidth: '1'
  borderStyle: solid
  role-card-border: neutral-400
  useRadius: true
  radiusSmall: '8'
  radiusLarge: '16'
  iconLibrary: none
  iconName: ''
  iconUrl: ''
  role-action: action-600
  role-action-hover: action-700
  role-alternate-action: primary-900
  role-alternate-action-hover: primary-800
  role-focus-ring: primary-800
  role-button-background: action-600
  role-button-text: greyscale-100
  role-button-hover-background: action-700
  role-button-hover-text: greyscale-100
  role-nav-background: '@primary-background'
  role-nav-text: '@action'
  role-nav-hover: '@action-hover'
  role-nav-current: neutral-700
  role-card-background: '@primary-background'
  role-card-text: '@primary-text'
  role-icon-color: '@primary-text'
seeds:
  - name: primary
    value: '#101923'
  - name: secondary
    value: '#00D9E8'
  - name: action
    value: '#00BFCB'
  - name: accent
    value: '#D9FF00'
  - name: neutral
    value: '#F4F8F7'
  - name: brand
    value: '#FF1744'
shades:
  - name: primary
    values:
      - step: 100
        value: '#DDE6F0'
      - step: 200
        value: '#B6BFCA'
      - step: 300
        value: '#919AA5'
      - step: 400
        value: '#6D7782'
      - step: 500
        value: '#4C5560'
      - step: 600
        value: '#2C3640'
      - step: 700
        value: '#101923'
      - step: 800
        value: '#0A121B'
      - step: 900
        value: '#050B13'
  - name: secondary
    values:
      - step: 100
        value: '#9CF6FF'
      - step: 200
        value: '#63E8F5'
      - step: 300
        value: '#00D9E8'
      - step: 400
        value: '#00BECB'
      - step: 500
        value: '#00A4AF'
      - step: 600
        value: '#008A94'
      - step: 700
        value: '#00727A'
      - step: 800
        value: '#005A61'
      - step: 900
        value: '#004349'
  - name: action
    values:
      - step: 100
        value: '#9CF6FE'
      - step: 200
        value: '#66DBE4'
      - step: 300
        value: '#00BFCB'
      - step: 400
        value: '#00A9B4'
      - step: 500
        value: '#00939D'
      - step: 600
        value: '#007E87'
      - step: 700
        value: '#006A71'
      - step: 800
        value: '#00565C'
      - step: 900
        value: '#004348'
  - name: accent
    values:
      - step: 100
        value: '#D9FF00'
      - step: 200
        value: '#C3E500'
      - step: 300
        value: '#ADCB00'
      - step: 400
        value: '#97B200'
      - step: 500
        value: '#829A00'
      - step: 600
        value: '#6E8200'
      - step: 700
        value: '#5A6B00'
      - step: 800
        value: '#475500'
      - step: 900
        value: '#354000'
  - name: neutral
    values:
      - step: 100
        value: '#F4F8F7'
      - step: 200
        value: '#DADEDD'
      - step: 300
        value: '#C1C5C4'
      - step: 400
        value: '#A8ACAB'
      - step: 500
        value: '#909493'
      - step: 600
        value: '#797C7C'
      - step: 700
        value: '#636665'
      - step: 800
        value: '#4D504F'
      - step: 900
        value: '#383B3A'
  - name: brand
    values:
      - step: 100
        value: '#FFDBD9'
      - step: 200
        value: '#FFADAB'
      - step: 300
        value: '#FF787B'
      - step: 400
        value: '#FF1744'
      - step: 500
        value: '#E40038'
      - step: 600
        value: '#C60030'
      - step: 700
        value: '#A90027'
      - step: 800
        value: '#8D001F'
      - step: 900
        value: '#720017'
additional_colors: []
---

# Design system

## Overview

An editorial guide for curious readers discovering impactful artists and projects across fashion, photography, and digital media.

## Colors

A Jet Set Radio inspired palette: deep city-night navy, crisp off-white, electric cyan and teal, acid-lime highlights, saturated blue, and a punch of vivid red. Use the cool brights as graphic blocks and the red as a small graffiti-like accent around artist imagery.

## Typography

Use a confident editorial serif for large story titles and a clear contemporary sans for body copy. Reserve JetBrains Mono for category labels and metadata; use the decorative Monsieur La Doulaise sparingly as a wordmark or pull-quote accent.

## Layout

A flexible editorial grid that pairs large artwork with concise story summaries. Keep category pages scannable and allow a feature story to take the lead.

## Responsive layout

On narrow screens, stack the feature story and cards in one column with a compact menu. At wide widths, use a two-column hero and a three-column card grid, with the same reading order and generous gutters.

## Elevation and Depth

Use thin ink-colored borders and small, consistent corner radii. Avoid heavy shadows so image-led layouts feel like a printed culture magazine.

## Interaction, components and icons

Create reusable artist cards, category labels, image captions, and strong editorial links. Artwork should retain its own colors and never be overlaid with text.

## Component notes

Navigation links indicate the current section; cards link to artist profiles. Provide clear hover and keyboard-focus states, meaningful image alt text, and captions for credited artwork.

## Icon usage


