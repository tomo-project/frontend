import { Link } from 'react-router';

import { Button } from '@/shared/ui';

import { StatusTray } from './status-tray';

export function ErrorPage() {
  return (
    <StatusTray
      code="500"
      title="일시적인 문제가 생겼어요"
      description="잠시 후 다시 시도해 주세요. 문제가 계속되면 whitejungle2@gmail.com으로 알려 주세요."
      actions={
        <>
          <Button
            variant="primary"
            size="lg"
            icon="refresh"
            onClick={() => window.location.reload()}
          >
            다시 시도
          </Button>
          <Button size="lg" asChild>
            <Link to="/">홈으로</Link>
          </Button>
        </>
      }
    />
  );
}
