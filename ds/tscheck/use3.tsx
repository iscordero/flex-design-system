import * as React from 'react';
import { SpeakerList, FeatureList, AppGrid, EventBanner, StatCard, Stats, Carousel, Form, HoverCard, FeatureMatrix, DetailComparison, MarketingTable, TextLink, Hyperlink, Tag, Flag, Marker, Tabs, TabModule, DrawerCard, LogoHierarchy, Avatar, Hero } from './qualys';
export const a = <HoverCard kind="profile" name="Jordan Rivera" designation="Director" link={{ href: '#' }}><Avatar /></HoverCard>;
export const b = <HoverCard kind="logo" logo="x.svg" title="Partner" body="Text" link={{ label: 'View', href: '#' }} inline />;
export const d = <FeatureMatrix columns={[{ id: 'q', name: 'Qualys' }, 'Other']} sections={[{ title: 'S', open: true, rows: [['A', 1, 0], { label: 'B', values: [true, false] }] }]} />;
export const e = <DetailComparison columns={[{ id: 'q', name: 'Qualys' }, { id: 'o', name: 'Other' }]} sections={[{ title: 'S', heading: 'H', copy: { q: 'x', o: { heading: 'h', body: 'y' } } }]} />;
export const f = <MarketingTable label="L" columns={[{ title: "A" }, { logo: "l.svg", logoAlt: "Qualys", subtitle: "Adv", featured: true }]} rows={[{ title: "R", cells: ["x"] }]} tone="dark" image={{ src: "a.jpg", focus: "54%" }} />;
export const g = [<TextLink iconLeft="download" href="#">x</TextLink>, <Hyperlink arrow="always" disabled href="#">x</Hyperlink>, <Tag variant="eyebrow">x</Tag>, <Flag size="sm">x</Flag>, <Marker side="right" tone="blue" />,
  <Tabs items={[{ label: 'a' }]} autoplay={5000} />, <TabModule items={[]} autoplay />, <TabModule items={[]} height="fit" contentWidth="full" />, <DrawerCard title="t" ctaVisibility="open-only" speakerVisibility="open-only" profileCards />,
  <LogoHierarchy tiers={[{ logos: [{ src: 'a.svg', alt: 'A', card: { title: 'A', body: 'b', link: { href: '#' } } }] }]} />];
export const h2 = [<SpeakerList speakers={[{ name: 'A', role: 'B', image: 'a.jpg' }, { name: 'C' }]} layout="vertical" size="md" />,
  <FeatureList items={['One', { label: 'Two', href: '#' }]} columns={2} card={false} label="Included" />,
  <AppGrid title="T" body="B" link={{ label: 'Explore', href: '#' }} groups={[{ title: 'G', icon: 'i.svg', links: ['a', { label: 'b', href: '#' }] }]} />,
  <EventBanner series="Cyber Risk Series" tag="Live Virtual Event" title="T" action={{ label: 'Watch Now', href: '#' }} video="v.mp4" image="p.jpg" tone="dark" />,
  <StatCard tone="plain" value="99" suffix="%" label="L" />, <Stats layout="cards" tone="plain" items={[{ value: 1, label: 'a' }]} />,
  <StatCard value="70" suffix="%" label="Reduce" labelPosition="above" />, <Stats labelPosition="above" items={[{ value: 3, suffix: 'x', label: 'Up to', labelPosition: 'below' }]} />,
  <Carousel title="Latest" link={{ label: 'View All', href: '#' }}><div /></Carousel>,
  <Form submitted success={{ title: 'Done', message: 'm', actionLabel: 'Download', href: '#' }} fields={[]} />];
import { Media, Button, Icon, GeneralContent } from './qualys';
export const media = [<Media src="a.png" alt="A dashboard" fit="width" />, <Media video="v.mp4" poster="p.jpg" playLabel="Play the product tour" />,
  <Button iconLeft="play">Watch Video</Button>, <Icon name="play" />, <GeneralContent title="T" media={{ src: 'a.png', alt: '', fit: 'width' }} />];
export const tru = [<Hero size="rg" title="T" body="B" logo="m.png" background={{ src: 'a.webp', overlay: false, ratio: 2000 / 736, inset: '12%', position: '80% 50%' }} />,
  <Hero title="T" logo={{ src: 'm.png', alt: '' }} background="a.jpg" />,
  <Hero size="rg" eyebrow="E" title="T" body="B" background={{ src: 'd.webp', spotlight: true, focus: '10.75% 25.9%', zoom: 1.115 }} />];
