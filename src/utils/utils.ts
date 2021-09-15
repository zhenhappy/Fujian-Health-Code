import QRCode from 'qrcode';
import infoList from '@/config/infoList';
import addressList from '@/config/addressList';

export const isWeChat = () => /(MicroMessenger)/i.test(navigator.userAgent);

export const isWeChatDevTools = () => /(wechatdevtools)/i.test(navigator.userAgent);

export const isAndroid = () => /(android)/i.test(navigator.userAgent);

export const isIOS = () => /iPad|iPhone|iPod/i.test(navigator.userAgent);

export const isWeb = () => !isAndroid() && !isIOS();

export const getRandomMobile = () => {
  const headerNums = [
    '139',
    '138',
    '137',
    '136',
    '135',
    '134',
    '159',
    '158',
    '157',
    '150',
    '151',
    '152',
    '188',
    '187',
    '182',
    '183',
    '184',
    '178',
    '130',
    '131',
    '132',
    '156',
    '155',
    '186',
    '185',
    '176',
    '133',
    '153',
    '189',
    '180',
    '181',
    '177',
  ];
  const headerNum = headerNums[parseInt(String(Math.random() * 10), 10)];
  const bodyNum = Math.random().toString().replace('0.', '').slice(0, 8);
  return headerNum + bodyNum;
};

export const getRandomUser = () => ({
  ...infoList[Math.floor(Math.random() * infoList.length)],
  mobile: getRandomMobile(),
});

export const getRandomAddress = () => ({
  ...addressList[Math.floor(Math.random() * addressList.length)]
})

export const getRandomCode = () =>
  btoa(
    btoa(
      btoa(
        btoa(
          btoa(
            btoa(
              btoa(
                `${`${Math.random()}`.substr(-4)} ${`${Math.random()}`.substr(-4)} ${`${Math.random()}`.substr(-4)}`,
              ),
            ),
          ),
        ),
      ),
    ),
  ).toString();

export const getRandomQrcode = () =>
  QRCode.toDataURL(getRandomCode(), {
    errorCorrectionLevel: 'high',
    margin: 0,
    width: 833,
    color: {
      dark: '#2ba566',
      light: '#FFFFFF',
    },
  });

export const isStandalone = () => navigator.standalone || window.matchMedia('(display-mode: standalone)').matches;

export const getSafeAreaInset = (_: string) =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--safe-area-inset-${_}`));
