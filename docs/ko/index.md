---
layout: home

hero:
  name: "Security Handbook"
  text: "주제별 시큐리티\n지식 베이스"
  tagline: "클라우드, 애플리케이션, DB, 인프라, CI/CD, 개발 프로세스까지 실무에서 바로 쓰는 보안 관점 정리"
  actions:
    - theme: brand
      text: 기본 원칙부터 읽기
      link: /ko/01-fundamentals/principles
    - theme: alt
      text: PR 리뷰 체크리스트
      link: /ko/08-checklists/pr-review

features:
  - title: 01. 보안 기초
    details: CIA, 최소 권한의 원칙, 다층 방어, Zero Trust 등 모든 주제에 공통으로 적용되는 판단 기준을 정리합니다.
    link: /ko/01-fundamentals/principles
  - title: 02. 클라우드
    details: IAM, 네트워크, 스토리지, IaC 등 클라우드 기반을 안전하게 구축·운영하기 위한 설계 지침을 정리합니다.
    link: /ko/02-cloud/overview
  - title: 03. 애플리케이션
    details: 인증·인가(OAuth2 / OIDC / JWT), 입력 검증, API·프론트엔드 방어책 등 구현 수준의 대책을 다룹니다.
    link: /ko/03-application/overview
  - title: 04. 데이터베이스
    details: DB 접속 최소 권한화, 저장·전송 암호화, 데이터 마스킹, SQL 인젝션 대책을 정리합니다.
    link: /ko/04-database/overview
  - title: 05. 컨테이너·인프라
    details: 컨테이너 이미지 최소화, 비루트 실행, Kubernetes RBAC·NetworkPolicy 등 런타임 방어를 다룹니다.
    link: /ko/05-container-and-infra/overview
  - title: 06. CI/CD·서플라이 체인
    details: 시크릿 관리, SAST/DAST, 의존성 스캔, GitHub Actions 안전 운영 방법을 정리합니다.
    link: /ko/06-cicd-and-supply-chain/overview
  - title: 07. 개발 프로세스·설계 관점
    details: 위협 모델링, 시큐어 코드 리뷰, 로그·모니터링 설계 등 개발 수명주기 전반의 관점을 정리합니다.
    link: /ko/07-development-perspectives/overview
  - title: 08. 실무 체크리스트
    details: PR 리뷰, DB 설계, 배포 전 점검 등 일상 개발에서 바로 쓰는 체크리스트를 제공합니다.
    link: /ko/08-checklists/pr-review
---
