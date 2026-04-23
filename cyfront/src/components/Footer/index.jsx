import { useIntl } from 'umi';
import { DefaultFooter } from '@ant-design/pro-layout';

export default () => {
  const intl = useIntl();

  return (
    <DefaultFooter
      copyright='黄河文化资源调查系统'
      /* 不能删除整个link，因为没有这个属性它会去默认提供原样的 */
      links={null}
    />
  );
};
