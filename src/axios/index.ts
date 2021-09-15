import Axios from 'axios'
import { enhance } from 'foca-axios'

const axios = enhance(Axios.create(), {
  throttle: false,
  retry: false,
  cache: false,
});

axios.defaults.baseURL = ''
axios.defaults.headers.post['Content-Type'] =
  'application/x-www-form-urlencoded;charset=UTF-8'

export default axios
