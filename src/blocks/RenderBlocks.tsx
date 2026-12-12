import type { Page } from '@/payload-types'
import { AboutHeroComponent } from './AboutHero/Component'
import { CardGridComponent } from './CardGrid/Component'
import { CTAComponent } from './CTA/Component'
import { EnquiryFormComponent } from './EnquiryForm/Component'
import { FaqListComponent } from './FaqList/Component'
import { FeaturedUniversitiesComponent } from './FeaturedUniversities/Component'
import { FounderComponent } from './Founder/Component'
import { HeroComponent } from './Hero/Component'
import { LatestGuidesComponent } from './LatestGuides/Component'
import { PricingPlansComponent } from './PricingPlans/Component'
import { RichTextComponent } from './RichText/Component'
import { StatsComponent } from './Stats/Component'
import { StepsComponent } from './Steps/Component'
import { StoryComponent } from './Story/Component'
import { StudentStoriesComponent } from './StudentStories/Component'
import { VideoFeatureComponent } from './VideoFeature/Component'
import { WhyChooseComponent } from './WhyChoose/Component'

export function RenderBlocks({ blocks }: { blocks?: Page['layout'] }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block) => {
        switch (block.blockType) {
          case 'aboutHero':
            return <AboutHeroComponent key={block.id} {...block} />
          case 'cardGrid':
            return <CardGridComponent key={block.id} {...block} />
          case 'cta':
            return <CTAComponent key={block.id} {...block} />
          case 'enquiryForm':
            return <EnquiryFormComponent key={block.id} {...block} />
          case 'faqList':
            return <FaqListComponent key={block.id} {...block} />
          case 'featuredUniversities':
            return <FeaturedUniversitiesComponent key={block.id} {...block} />
          case 'founder':
            return <FounderComponent key={block.id} {...block} />
          case 'hero':
            return <HeroComponent key={block.id} {...block} />
          case 'latestGuides':
            return <LatestGuidesComponent key={block.id} {...block} />
          case 'pricingPlans':
            return <PricingPlansComponent key={block.id} {...block} />
          case 'richText':
            return <RichTextComponent key={block.id} {...block} />
          case 'stats':
            return <StatsComponent key={block.id} {...block} />
          case 'steps':
            return <StepsComponent key={block.id} {...block} />
          case 'story':
            return <StoryComponent key={block.id} {...block} />
          case 'studentStories':
            return <StudentStoriesComponent key={block.id} {...block} />
          case 'videoFeature':
            return <VideoFeatureComponent key={block.id} {...block} />
          case 'whyChoose':
            return <WhyChooseComponent key={block.id} {...block} />
          default:
            return null
        }
      })}
    </>
  )
}
