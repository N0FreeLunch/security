import { defineConfig } from 'vitepress'

const jaSidebar = [
  {
    text: 'はじめに',
    items: [{ text: '用語集 (Glossary)', link: '/glossary' }]
  },
  {
    text: '01. セキュリティ基礎',
    collapsed: false,
    items: [{ text: '基本原則 (CIA・最小権限・多層防御)', link: '/01-fundamentals/principles' }]
  },
  {
    text: '02. クラウド',
    collapsed: false,
    items: [
      { text: 'クラウドセキュリティ概要', link: '/02-cloud/overview' },
      { text: 'IAM とアクセス制御', link: '/02-cloud/iam-and-access' }
    ]
  },
  {
    text: '03. アプリケーション',
    collapsed: false,
    items: [
      { text: 'アプリケーションセキュリティ概要', link: '/03-application/overview' },
      { text: '認証・認可 (OAuth2 / OIDC / JWT)', link: '/03-application/authentication-and-authz' },
      { text: 'API セキュリティと不正利用対策', link: '/03-application/api-security-and-abuse-prevention' }
    ]
  },
  {
    text: '04. データベース',
    collapsed: false,
    items: [
      { text: 'データベースセキュリティ概要', link: '/04-database/overview' },
      { text: 'アクセス制御・最小権限・暗号化', link: '/04-database/access-and-encryption' }
    ]
  },
  {
    text: '05. コンテナ・インフラ',
    collapsed: false,
    items: [{ text: 'コンテナ・インフラ概要', link: '/05-container-and-infra/overview' }]
  },
  {
    text: '06. CI/CD・サプライチェーン',
    collapsed: false,
    items: [{ text: 'CI/CD・サプライチェーン概要', link: '/06-cicd-and-supply-chain/overview' }]
  },
  {
    text: '07. 開発プロセス・設計観点',
    collapsed: false,
    items: [
      { text: '設計・開発プロセスの観点', link: '/07-development-perspectives/overview' },
      { text: '脅威モデリング入門', link: '/07-development-perspectives/threat-modeling' }
    ]
  },
  {
    text: '08. 実務チェックリスト',
    collapsed: false,
    items: [{ text: 'PR レビューチェックリスト', link: '/08-checklists/pr-review' }]
  }
]

const koSidebar = [
  {
    text: '시작하기',
    items: [{ text: '용어집 (Glossary)', link: '/ko/glossary' }]
  },
  {
    text: '01. 보안 기초',
    collapsed: false,
    items: [{ text: '기본 원칙 (CIA·최소 권한·다층 방어)', link: '/ko/01-fundamentals/principles' }]
  },
  {
    text: '02. 클라우드',
    collapsed: false,
    items: [
      { text: '클라우드 보안 개요', link: '/ko/02-cloud/overview' },
      { text: 'IAM과 접근 제어', link: '/ko/02-cloud/iam-and-access' }
    ]
  },
  {
    text: '03. 애플리케이션',
    collapsed: false,
    items: [
      { text: '애플리케이션 보안 개요', link: '/ko/03-application/overview' },
      { text: '인증·인가 (OAuth2 / OIDC / JWT)', link: '/ko/03-application/authentication-and-authz' },
      { text: 'API 보안 및 부정 이용 대책', link: '/ko/03-application/api-security-and-abuse-prevention' }
    ]
  },
  {
    text: '04. 데이터베이스',
    collapsed: false,
    items: [
      { text: '데이터베이스 보안 개요', link: '/ko/04-database/overview' },
      { text: '접근 제어·최소 권한·암호화', link: '/ko/04-database/access-and-encryption' }
    ]
  },
  {
    text: '05. 컨테이너·인프라',
    collapsed: false,
    items: [{ text: '컨테이너·인프라 개요', link: '/ko/05-container-and-infra/overview' }]
  },
  {
    text: '06. CI/CD·서플라이 체인',
    collapsed: false,
    items: [{ text: 'CI/CD·서플라이 체인 개요', link: '/ko/06-cicd-and-supply-chain/overview' }]
  },
  {
    text: '07. 개발 프로세스·설계 관점',
    collapsed: false,
    items: [
      { text: '설계·개발 프로세스 관점', link: '/ko/07-development-perspectives/overview' },
      { text: '위협 모델링 입문', link: '/ko/07-development-perspectives/threat-modeling' }
    ]
  },
  {
    text: '08. 실무 체크리스트',
    collapsed: false,
    items: [{ text: 'PR 리뷰 체크리스트', link: '/ko/08-checklists/pr-review' }]
  }
]

const enSidebar = [
  {
    text: 'Getting Started',
    items: [{ text: 'Glossary', link: '/en/glossary' }]
  },
  {
    text: '01. Security Fundamentals',
    collapsed: false,
    items: [{ text: 'Core Principles (CIA, Least Privilege)', link: '/en/01-fundamentals/principles' }]
  },
  {
    text: '02. Cloud',
    collapsed: false,
    items: [
      { text: 'Cloud Security Overview', link: '/en/02-cloud/overview' },
      { text: 'IAM & Access Control', link: '/en/02-cloud/iam-and-access' }
    ]
  },
  {
    text: '03. Application',
    collapsed: false,
    items: [
      { text: 'Application Security Overview', link: '/en/03-application/overview' },
      { text: 'AuthN & AuthZ (OAuth2 / OIDC / JWT)', link: '/en/03-application/authentication-and-authz' },
      { text: 'API Security & Abuse Prevention', link: '/en/03-application/api-security-and-abuse-prevention' }
    ]
  },
  {
    text: '04. Database',
    collapsed: false,
    items: [
      { text: 'Database Security Overview', link: '/en/04-database/overview' },
      { text: 'Access Control & Encryption', link: '/en/04-database/access-and-encryption' }
    ]
  },
  {
    text: '05. Container & Infra',
    collapsed: false,
    items: [{ text: 'Container & Infra Overview', link: '/en/05-container-and-infra/overview' }]
  },
  {
    text: '06. CI/CD & Supply Chain',
    collapsed: false,
    items: [{ text: 'CI/CD & Supply Chain Overview', link: '/en/06-cicd-and-supply-chain/overview' }]
  },
  {
    text: '07. Development Perspectives',
    collapsed: false,
    items: [
      { text: 'SDLC Security Perspectives', link: '/en/07-development-perspectives/overview' },
      { text: 'Threat Modeling Basics', link: '/en/07-development-perspectives/threat-modeling' }
    ]
  },
  {
    text: '08. Checklists',
    collapsed: false,
    items: [{ text: 'PR Review Checklist', link: '/en/08-checklists/pr-review' }]
  }
]

export default defineConfig({
  title: 'Security Handbook',
  description: 'Cloud, Application, Database, and SDLC Security Knowledge Base',

  // GitHub Pages で https://<username>.github.io/<repo-name>/ に公開する場合の設定
  // リポジトリ名が異なる場合は '/<repo-name>/' に変更してください（独自ドメインの場合は '/'）
  base: '/security/',

  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: true,

  locales: {
    root: {
      label: '日本語',
      lang: 'ja-JP',
      themeConfig: {
        nav: [
          { text: 'ホーム', link: '/' },
          { text: '基礎', link: '/01-fundamentals/principles' },
          {
            text: 'ドメイン別',
            items: [
              { text: 'クラウド', link: '/02-cloud/overview' },
              { text: 'アプリケーション', link: '/03-application/overview' },
              { text: 'データベース', link: '/04-database/overview' },
              { text: 'コンテナ・インフラ', link: '/05-container-and-infra/overview' },
              { text: 'CI/CD・サプライチェーン', link: '/06-cicd-and-supply-chain/overview' }
            ]
          },
          { text: '開発観点', link: '/07-development-perspectives/overview' },
          { text: 'チェックリスト', link: '/08-checklists/pr-review' }
        ],
        sidebar: jaSidebar,
        outline: { level: [2, 3], label: '目次' },
        docFooter: { prev: '前のページ', next: '次のページ' },
        lastUpdated: { text: '最終更新日' },
        darkModeSwitchLabel: '外観',
        sidebarMenuLabel: 'メニュー',
        returnToTopLabel: 'トップに戻る'
      }
    },
    ko: {
      label: '한국어',
      lang: 'ko-KR',
      link: '/ko/',
      themeConfig: {
        nav: [
          { text: '홈', link: '/ko/' },
          { text: '기초', link: '/ko/01-fundamentals/principles' },
          {
            text: '주제별',
            items: [
              { text: '클라우드', link: '/ko/02-cloud/overview' },
              { text: '애플리케이션', link: '/ko/03-application/overview' },
              { text: '데이터베이스', link: '/ko/04-database/overview' },
              { text: '컨테이너·인프라', link: '/ko/05-container-and-infra/overview' },
              { text: 'CI/CD·서플라이 체인', link: '/ko/06-cicd-and-supply-chain/overview' }
            ]
          },
          { text: '개발 관점', link: '/ko/07-development-perspectives/overview' },
          { text: '체크리스트', link: '/ko/08-checklists/pr-review' }
        ],
        sidebar: koSidebar,
        outline: { level: [2, 3], label: '목차' },
        docFooter: { prev: '이전 페이지', next: '다음 페이지' },
        lastUpdated: { text: '최종 업데이트' },
        darkModeSwitchLabel: '테마',
        sidebarMenuLabel: '메뉴',
        returnToTopLabel: '맨 위로'
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Fundamentals', link: '/en/01-fundamentals/principles' },
          {
            text: 'Topics',
            items: [
              { text: 'Cloud', link: '/en/02-cloud/overview' },
              { text: 'Application', link: '/en/03-application/overview' },
              { text: 'Database', link: '/en/04-database/overview' },
              { text: 'Container & Infra', link: '/en/05-container-and-infra/overview' },
              { text: 'CI/CD & Supply Chain', link: '/en/06-cicd-and-supply-chain/overview' }
            ]
          },
          { text: 'SDLC', link: '/en/07-development-perspectives/overview' },
          { text: 'Checklists', link: '/en/08-checklists/pr-review' }
        ],
        sidebar: enSidebar,
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        lastUpdated: { text: 'Last updated' }
      }
    }
  },

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '検索', buttonAriaLabel: '検索' },
              modal: {
                noResultsText: '該当する記事が見つかりませんでした',
                resetButtonTitle: '検索条件をリセット',
                footer: { selectText: '選択', navigateText: '移動', closeText: '閉じる' }
              }
            }
          },
          ko: {
            translations: {
              button: { buttonText: '검색', buttonAriaLabel: '검색' },
              modal: {
                noResultsText: '검색 결과가 없습니다',
                resetButtonTitle: '검색어 초기화',
                footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' }
              }
            }
          }
        }
      }
    }
  }
})
