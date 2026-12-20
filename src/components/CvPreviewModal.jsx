import { CV_FILE_NAME, CV_META, CV_URL, PROFILE } from '../data/profile';
import DocumentPreviewModal from './DocumentPreviewModal';

const cvPreviewAssets = import.meta.glob('../assets/cv-preview.{png,webp,jpg,jpeg}', {
  eager: true,
  import: 'default',
});
const optionalPreviewImage = Object.values(cvPreviewAssets)[0] ?? null;

const CV_DOCUMENT = {
  title: `${PROFILE.shortName} — CV`,
  heading: PROFILE.name,
  type: 'pdf',
  url: CV_URL,
  downloadName: CV_FILE_NAME,
  meta: `${CV_META.format} · ${CV_META.pages} · ${CV_META.updated}`,
  badges: [CV_META.format, CV_META.pages, `Updated ${CV_META.updated}`],
  issuer: CV_META.role,
  location: PROFILE.location,
  highlights: PROFILE.highlights,
  previewImage: optionalPreviewImage,
  imageAlt: `Preview thumbnail of ${PROFILE.name}'s resume`,
  icon: 'fa-regular fa-file-pdf',
  openLabel: 'Open Full PDF',
  downloadLabel: 'Download CV',
};

function CvPreviewModal({ isOpen, onClose }) {
  return (
    <DocumentPreviewModal
      isOpen={isOpen}
      onClose={onClose}
      documentItem={CV_DOCUMENT}
    />
  );
}

export default CvPreviewModal;
