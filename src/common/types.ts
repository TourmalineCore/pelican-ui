import { StaticImageData } from "next/image";
import { AppRoute, BlockTypes } from "./enum";
import {
  DiscountsCategoriesComponent,
  DiscountsTermsComponent,
  HomeMapCardComponent,
  HomeServicesComponent,
  HomeTicketsComponent,
  SharedCardsComponent,
  SharedHeroComponent,
  SharedImageWithButtonGridComponent,
  SharedMarkdownBlockComponent,
  SharedSeoComponent,
  SharedStepsComponent,
  SharedTextAndMediaComponent,
  SharedTicketsComponent,
  VisitingRulesEmergencyPhonesComponent,
  VisitingRulesPhotosPolicyComponent,
  VisitingRulesVisitingRulesMainComponent,
} from "./api-types";

// Page

export type HomePageProps = {
  seo: Seo;
  blocks: (
    HeroComponentProps
    | TextAndMediaComponentProps
    | ServicesComponentProps
    | ImageWithButtonGridComponentProps
    | MapComponentProps
    | HomeTicketsComponentProps
  )[];
};

export type ContactZooPageProps = {
  seo: Seo;
  blocks: (
    HeroComponentProps
    | SharedTicketsComponentProps
  )[];
};

export type NewsPageProps = {
  newsTitle: string;
  seo?: Seo;
};

export type DocumentsPageProps = {
  documentsTitle: string;
  seo?: Seo;
};

export type DiscountsPageProps = {
  seo?: Seo;
  blocks:(DiscountsTermsComponentProps
  | DiscountsCategoriesComponentProps
  )[];
};

export type VisitingRulesPageProps = {
  seo: Seo;
  blocks: (
    VisitingRulesMainComponentProps
    | VisitingRulesWarningsComponentProps
    | VisitingRulesPhotosPolicyComponentProps
    | VisitingRulesEmergencyPhonesComponentProps
  )[];
};

export type OtherPageProps = {
  title: string;
  seo?: Seo;
};

// Component

export type GlobalComponentProps = {
  navigationLinks: {
    id: number;
    name: string;
    link: AppRoute;
  }[];
  officialLinks: {
    id: number;
    name: string;
    link: string;
    icon?: {
      path:StaticImageData;
      alt: string;
    };
  }[];
  footerUserLinks: {
    id: number;
    name: string;
    link: string;
  }[];
  footerAboutLinks: {
    id: number;
    name: string;
    link: string;
  }[];
  email: string;
  phone: string;
  popupTicketBuyText: string;
  footerNavTitleLeft: string;
  footerNavTitleRight: string;
  ticketsPopup: {
    generalTicketsLink: string;
    generalTickets: {
      id: number;
      category: string;
      price: string;
      description?: string;
    }[];
    subsidizedTicket: {
      category: string;
      description: string;
      categories: {
        id: number;
        category: string;
        price: string;
      }[];
      button: {
        label: string;
      };
    };
    visitingRulesAccordion: {
      images: {
        url: string;
        alternativeText: string;
      }[];
      button: {
        label: string;
        link: string;
      };
    };
    ticketRefundAccordion: {
      refundHead: string;
      refundBody: {
        id: number;
        refundReason: string;
      }[];
      button: {
        label: string;
        link: string;
      };
    };
    buyTicketsButton: {
      label: string;
      link: string;
    };
    note: string;
  };
};

export type DiscountsCategoriesComponentProps = {
  id: number;
  __component: BlockTypes.DISCOUNTS_CATEGORIES;
  title: string;
  categoriesCards: CategoriesCards[];
  remark: {
    title:string;
    file: string;
  };
};

export type CategoriesCards = {
  id: number;
  title: string;
  note?: string;
  price: string;
  rules: {
    terms?: string[];
    info?: string;
    docs?: string[];
    basis?: {
      title:string;
      file: string;
    }[];
  };
};

export type DiscountsTermsComponentProps = {
  id: number;
  __component: BlockTypes.DISCOUNTS_TERMS;
  title: string;
  subtitle: string;
  rulesCards: Rules[];
};

export type Rules = {
  id: number;
  text: string;
};

export type HeroComponentProps = {
  id: number;
  __component: BlockTypes.SHARED_HERO;
  title: string;
  image: Image;
  scheduleTitle: string;
  scheduleTimetables: Timetable[];
  infoCardTitle?: string;
  infoCardDescription: string;
} & BlockPosition;

export type Timetable = {
  id: number;
  days: string;
  time: string;
  ticketsOfficeTime: string;
};

export type TextAndMediaComponentProps = {
  id: number;
  __component: BlockTypes.SHARED_TEXT_AND_MEDIA;
  title?: string;
  description: string;
  media: {
    alternativeText: string;
    url: string;
    mime: string;
  };
  contentOrder: "Текст слева" | "Текст справа";
  viewFootsteps: boolean;
} & BlockPosition;

export type ArticleComponentProps = Omit<NewsArticleProps, 'id' | 'link' | 'labels'> & {
  __component: BlockTypes.SHARED_ARTICLE;
} & BlockPosition;

export type NewsArticleProps = CardProps & {
  slug: string;
  innerContent: string;
  date?: string;
  seo?: Seo;
};

export type ServicesComponentProps = {
  id: number;
  __component: BlockTypes.HOME_SERVICES;
  title: string;
  cards: CardProps[];
  phone: string;
  email: string;
};

export type CardsComponentProps = {
  id: number;
  __component: BlockTypes.SHARED_CARDS;
  title: string;
  cards: CardProps[];
};

export type CardProps = {
  id: number | string;
  image: Image;
  title: string;
  description?: string;
  link?: string;
  labels?: {
    id: number;
    text: string;
  }[];
  isPinned?: boolean;
};

export type ImageWithButtonGridComponentProps = {
  id: number;
  __component: BlockTypes.SHARED_IMAGE_WITH_BUTTON_GRID;
  title?: string;
  description: string;
  largeImage: Image;
  smallImage?: Image;
  link: string;
  label: string;
  isInternalPage?: boolean;
} & BlockPosition;

export type MapComponentProps = {
  id: number;
  __component: BlockTypes.HOME_MAP;
  title: string;
  subtitle: string;
  note: string;
  image: Image;
};

export type SharedTicketsComponentProps = {
  id: number;
  __component: BlockTypes.SHARED_TICKETS;
  title: string;
  description?: string;
  link?: string;
  tickets: Ticket[];
  note?: string;
} & BlockPosition;

export type HomeTicketsComponentProps = {
  id: number;
  __component: BlockTypes.HOME_TICKETS;
  generalTicketsTitle: string;
  generalTickets: Ticket[];
  generalTicketsLink: string;
  subsidizedTickets: Ticket[];
  subsidizedTicketsLink: string;
  subsidizedTicketsTitle: string;
  subsidizedTicketsDescription?: string;
  isInternalPage?: boolean;
  contactZooNote?: string;
};

export type Ticket = {
  id: number;
  category: string;
  price: string;
  description?: string;
  frequency?: string;
  theme?: `Зелёный` | `Коричневый`;
};

export type CategoriesComponentProps = {
  id: number;
  __component: BlockTypes.SHARED_CATEGORIES;
  categoriesTitle: string;
  categories: Omit<CategoryProps, 'hasTabs'>[];
};

export type DocumentsProps = {
  id: number;
  date: string;
  showDate: boolean;
  title: string;
  subtitle?: string;
  description?: string;
  files: DocumentFileProps[] | [];
  category: {
    id: CategoryProps['id'];
  };
};

export type DocumentFileProps = {
  id: number;
  name: string;
  url: string;
  ext: string;
};

export type CategoryProps = {
  id: string | number;
  slug: string;
  title: string;
  pageUrl: string;
  hasTabs: boolean;
  seo?: Seo;
};

export type DocumentsTabsProps = {
  queryYear: string;
  availableYears: number[];
};

export type VisitingRulesComponentProps = {
  id: number;
  title: string;
  link: {
    label: string;
    path: string;
  };
  description: string;
  cardsTitle: string;
};

export type VisitingRulesCardProps = {
  id?: number;
  label: string;
  phone?: string;
  iconUrl?: string;
};

export type VisitingRulesMainComponentProps = VisitingRulesComponentProps & {
  __component: BlockTypes.VISITING_RULES_MAIN;
  cards: Omit<VisitingRulesCardProps, 'phone'>[];
};

export type VisitingRulesWarningsComponentProps = Pick<VisitingRulesComponentProps, 'id'> & {
  __component: BlockTypes.VISITING_RULES_WARNINGS;
  cards: Omit<VisitingRulesCardProps, 'iconUrl' | 'phone'>[];
};

export type VisitingRulesPhotosPolicyComponentProps = Pick<VisitingRulesComponentProps, 'id' | 'cardsTitle'> & {
  __component: BlockTypes.VISITING_RULES_PHOTOS_POLICY;
  cards: Omit<VisitingRulesCardProps, 'iconUrl' | 'phone'>[];
};

export type VisitingRulesEmergencyPhonesComponentProps = Pick<VisitingRulesComponentProps, 'id' | 'cardsTitle'> & {
  __component: BlockTypes.VISITING_RULES_EMERGENCY_PHONES;
  cards: Omit<VisitingRulesCardProps, 'iconUrl'>[];
};

export type MarkdownBlockProps = {
  __component: BlockTypes.SHARED_MARKDOWN_BLOCK;
  markdown: string;
} & BlockPosition;

export type SharedStepsCardComponent = {
  id?: number;
  text: string;
};

export type StepsBlockProps = {
  __component: BlockTypes.SHARED_STEPS_BLOCK;
  subtitle?: string;
  stepsCards: SharedStepsCardComponent[];
} & BlockPosition;

export type ApiBlock =
  SharedHeroComponent
  | HomeServicesComponent
  | SharedTextAndMediaComponent
  | SharedImageWithButtonGridComponent
  | HomeMapCardComponent
  | HomeTicketsComponent
  | SharedTicketsComponent
  | SharedCardsComponent
  | SharedSeoComponent & {
    __component: 'shared.seo';
  }
  | SharedMarkdownBlockComponent
  | SharedStepsComponent
  | DiscountsTermsComponent
  | DiscountsCategoriesComponent
  | VisitingRulesVisitingRulesMainComponent
  | VisitingRulesPhotosPolicyComponent
  | VisitingRulesEmergencyPhonesComponent;

export type PageData = {
  data: {
    blocks: ApiBlock[];
    seo?: SharedSeoComponent;
  };
} | null;

export type Seo = {
  metaTitle: string;
  metaDescription?: string;
  metaKeywords?: string;
  image?: {
    src: string;
    width?: number;
    height?: number;
  };
};

type BlockPosition = {
  isFirstBlock?: boolean;
  isLastBlock?: boolean;
};

type Image = {
  url: StaticImageData | string;
  alternativeText: string;
};

export type OptionYM = {
  clickmap: boolean;
  trackLinks: boolean;
  accurateTrackBounce: boolean;
  webvisor: boolean;
};

declare global {
  interface Window {
    ym: (id: number, operationName: string, option: OptionYM | string) => unknown;
    gtag: (operationName: string, ...arg: any) => unknown;
    Widget: (url: string, id: number) => void;
  }
}
