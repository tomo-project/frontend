import { Link, useNavigate } from 'react-router';

import { Button } from '@/shared/ui';

import { StatusTray } from './status-tray';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <StatusTray
      code="404"
      title="페이지를 찾을 수 없어요"
      description="요청하신 페이지가 없거나 주소가 바뀌었을 수 있어요."
      actions={
        <>
          <Button variant="primary" size="lg" asChild>
            <Link to="/">홈으로</Link>
          </Button>
          <Button size="lg" icon="chevron-left" onClick={() => navigate(-1)}>
            이전 페이지
          </Button>
        </>
      }
    />
  );
}
