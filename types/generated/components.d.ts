import type { Schema, Struct } from '@strapi/strapi';

export interface FormLienHeFormLienHe extends Struct.ComponentSchema {
  collectionName: 'components_form_lien_he_form_lien_he';
  info: {
    displayName: 'Form Li\u00EAn H\u1EC7';
    icon: 'check';
  };
  attributes: {
    button_text: Schema.Attribute.String;
    email_placeholder: Schema.Attribute.String;
    message_placeholder: Schema.Attribute.Text;
    name_placeholder: Schema.Attribute.String;
    phone_placeholder: Schema.Attribute.String;
    subject_placeholder: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface FormLienHeSoDienThoai extends Struct.ComponentSchema {
  collectionName: 'components_form_lien_he_so_dien_thoais';
  info: {
    displayName: 'S\u1ED1 \u0110i\u1EC7n Tho\u1EA1i';
    icon: 'feather';
  };
  attributes: {
    phone_number: Schema.Attribute.String;
  };
}

export interface FormLienHeThongTinLienHe extends Struct.ComponentSchema {
  collectionName: 'components_form_lien_he_thong_tin_lien_he';
  info: {
    displayName: 'Th\u00F4ng Tin Li\u00EAn H\u1EC7';
  };
  attributes: {
    address: Schema.Attribute.Text;
    email: Schema.Attribute.Email;
    phone_numbers: Schema.Attribute.Component<
      'form-lien-he.so-dien-thoai',
      true
    >;
    title: Schema.Attribute.String;
    working_hours: Schema.Attribute.String;
  };
}

export interface HoiDapCauHoiThuongGap extends Struct.ComponentSchema {
  collectionName: 'components_hoi_dap_cau_hoi_thuong_gaps';
  info: {
    displayName: 'C\u00E2u H\u1ECFi Th\u01B0\u1EDDng G\u1EB7p';
  };
  attributes: {
    CauHoiThuongGap: Schema.Attribute.Component<'hoi-dap.hoi-and-dap', true>;
    title: Schema.Attribute.String;
  };
}

export interface HoiDapHoiAndDap extends Struct.ComponentSchema {
  collectionName: 'components_hoi_dap_hoi_and_daps';
  info: {
    displayName: 'H\u1ECFi & \u0110\u00E1p';
  };
  attributes: {
    answer: Schema.Attribute.Blocks;
    question: Schema.Attribute.String;
  };
}

export interface SectionsExamLevelsGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_exam_levels_grids';
  info: {
    displayName: 'Exam Levels Grid';
  };
  attributes: {
    datesubheading: Schema.Attribute.String;
    desLevel: Schema.Attribute.Blocks;
    heading: Schema.Attribute.String;
    levels: Schema.Attribute.Component<'sections.level-card', true>;
    quesion: Schema.Attribute.String;
    schoolLevel: Schema.Attribute.String;
    stemField: Schema.Attribute.String;
    subheading: Schema.Attribute.Blocks;
    titleLevel: Schema.Attribute.String;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    displayName: 'hero';
    icon: 'clock';
  };
  attributes: {
    heading: Schema.Attribute.String;
    subheading: Schema.Attribute.Blocks;
  };
}

export interface SectionsLevelCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_level_cards';
  info: {
    description: '';
    displayName: 'Level Card';
  };
  attributes: {
    ctaLabel: Schema.Attribute.String;
    description: Schema.Attribute.Blocks;
    durationMinutes: Schema.Attribute.String;
    gradeRange: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    link: Schema.Attribute.Component<'shared.link', false>;
    questionCount: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsSchool extends Struct.ComponentSchema {
  collectionName: 'components_sections_schools';
  info: {
    displayName: 'school';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsStatItem extends Struct.ComponentSchema {
  collectionName: 'components_sections_stat_items';
  info: {
    displayName: 'Stat Item';
  };
  attributes: {
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SectionsStats extends Struct.ComponentSchema {
  collectionName: 'components_sections_stats';
  info: {
    displayName: 'Stats';
  };
  attributes: {
    items: Schema.Attribute.Component<'sections.stat-item', true>;
  };
}

export interface SharedGallery extends Struct.ComponentSchema {
  collectionName: 'components_shared_galleries';
  info: {
    displayName: 'Gallery';
  };
  attributes: {
    caption: Schema.Attribute.Text;
    images: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    > &
      Schema.Attribute.Required;
  };
}

export interface SharedImage extends Struct.ComponentSchema {
  collectionName: 'components_shared_images';
  info: {
    displayName: 'Image';
  };
  attributes: {
    alt: Schema.Attribute.String;
    caption: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'link';
    icon: 'archive';
  };
  attributes: {
    ariaLabel: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean;
    slug: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<['internal', 'external']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'internal'>;
    url: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    displayName: 'Rich Text';
  };
  attributes: {
    body: Schema.Attribute.Blocks & Schema.Attribute.Required;
  };
}

export interface SharedStat extends Struct.ComponentSchema {
  collectionName: 'components_shared_stats';
  info: {
    displayName: 'stat';
    icon: 'code';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedThongBaoCuocThi extends Struct.ComponentSchema {
  collectionName: 'components_shared_thong_bao_cuoc_this';
  info: {
    description: '';
    displayName: 'ThongBaoCuocThi';
  };
  attributes: {
    deadlineDate: Schema.Attribute.String;
    deadlineTitle: Schema.Attribute.String;
    description: Schema.Attribute.Blocks;
    downloadButtonLink: Schema.Attribute.String;
    downloadButtonText: Schema.Attribute.String;
    isVisible: Schema.Attribute.Boolean;
    isVisibleDeadline: Schema.Attribute.Boolean;
    mainTitle: Schema.Attribute.String;
    note: Schema.Attribute.String;
    registerButtonLink: Schema.Attribute.String;
    registerButtonText: Schema.Attribute.String;
  };
}

export interface SharedVeCuocThi extends Struct.ComponentSchema {
  collectionName: 'components_shared_ve_cuoc_this';
  info: {
    description: '';
    displayName: 'VeCuocThi';
    icon: 'apps';
  };
  attributes: {
    aboutContestIntro: Schema.Attribute.Blocks;
    aboutContestTitle: Schema.Attribute.String;
    audienceScope: Schema.Attribute.Blocks;
    audScopeTitle: Schema.Attribute.String;
    missionContent: Schema.Attribute.Blocks;
    missionTitle: Schema.Attribute.String;
    registration: Schema.Attribute.Blocks;
    timelineTitle: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'form-lien-he.form-lien-he': FormLienHeFormLienHe;
      'form-lien-he.so-dien-thoai': FormLienHeSoDienThoai;
      'form-lien-he.thong-tin-lien-he': FormLienHeThongTinLienHe;
      'hoi-dap.cau-hoi-thuong-gap': HoiDapCauHoiThuongGap;
      'hoi-dap.hoi-and-dap': HoiDapHoiAndDap;
      'sections.exam-levels-grid': SectionsExamLevelsGrid;
      'sections.hero': SectionsHero;
      'sections.level-card': SectionsLevelCard;
      'sections.school': SectionsSchool;
      'sections.stat-item': SectionsStatItem;
      'sections.stats': SectionsStats;
      'shared.gallery': SharedGallery;
      'shared.image': SharedImage;
      'shared.link': SharedLink;
      'shared.rich-text': SharedRichText;
      'shared.stat': SharedStat;
      'shared.thong-bao-cuoc-thi': SharedThongBaoCuocThi;
      'shared.ve-cuoc-thi': SharedVeCuocThi;
    }
  }
}
