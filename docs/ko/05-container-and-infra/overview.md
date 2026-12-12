# 컨테이너·인프라 보안 개요

Docker 컨테이너나 Kubernetes, 호스트 OS 등 런타임 기반에서의 보안 관점을 정리합니다.

## 정리해 나갈 토픽

- 컨테이너 이미지 최소화와 취약점 스캔 (추후 추가)
- 비루트(non-root) 실행과 Linux Capabilities 제한 (추후 추가)
- Kubernetes RBAC·NetworkPolicy·Pod Security Standards (추후 추가)

## 컨테이너 설계의 기본 원칙

1. **이미지를 작게 유지한다**: Distroless나 Alpine 같은 최소 베이스 이미지를 사용해 불필요한 셸과 패키지를 포함하지 않습니다.
2. **root로 실행하지 않는다**: `USER` 지시어로 비특권 사용자로 프로세스를 기동합니다.
3. **읽기 전용 루트 파일시스템**: 가능하면 컨테이너의 루트 FS를 `readOnlyRootFilesystem: true`로 설정해 변조를 방지합니다.
