import React, { useState } from 'react';
import { AppModal } from './AppModal';

const reasons = ['불쾌한 표현', '광고·스팸', '부적절한 콘텐츠', '기타'];

export function ReportModal({
  visible,
  target,
  onClose,
}: {
  visible: boolean;
  target: string;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);

  const close = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AppModal
      visible={visible}
      emoji={submitted ? '🛡️' : '🚨'}
      title={submitted ? '신고가 접수됐어요' : `${target} 신고`}
      subtitle={
        submitted
          ? '운영팀이 내용을 확인하고 필요한 조치를 진행할게요.'
          : '신고 사유를 선택해 주세요. 허위 신고는 이용 제한 사유가 될 수 있어요.'
      }
      actions={
        submitted
          ? [{ label: '확인', onPress: close }]
          : [
              ...reasons.map(reason => ({
                label: reason,
                onPress: () => setSubmitted(true),
              })),
              { label: '취소', onPress: close, secondary: true },
            ]
      }
      onRequestClose={close}
    />
  );
}
