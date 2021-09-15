import initRem from 'init-rem';
import 'vant/lib/index.css';
import 'virtual:windi.css';
import 'virtual:windi-devtools';
import './app.scss';

initRem({
  designWidth: 375,
  baseFontSize: 4,
})
export default {
  install: () => {}
}
export const createStyle = () => {
  return {
    install () {}
  }
}
