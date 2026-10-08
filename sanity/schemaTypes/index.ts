import { roomType } from './room';
import { blogPostType } from './blogPost';
import {
  authorType,
  diningType,
  experienceType,
  facilityType,
  galleryType,
  faqType,
  testimonialType,
  hotelSettingsType,
  siteSettingsType,
  navigationType,
} from './otherSchemas';

export const schemaTypes = [
  hotelSettingsType,
  siteSettingsType,
  roomType,
  diningType,
  experienceType,
  facilityType,
  galleryType,
  blogPostType,
  authorType,
  faqType,
  testimonialType,
  navigationType,
];

export default schemaTypes;
