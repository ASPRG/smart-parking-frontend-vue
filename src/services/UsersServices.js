import Api from '@/services/Api'

export default {
  getUsers () {
    return Api().get('/getUsers')
  },
  addUsers (form) {
    return Api().post('/addUsersRFID', { name: form.name, rfidCode: form.kode_rfid })
  }
}
