import Api from '@/services/Api'
import { format } from 'date-fns'
import id from 'date-fns/locale/id'

const fmt = (date) => date ? format(new Date(date), 'dd LLLL yyyy HH:mm:ss', { locale: id }) : null

export default {
  getLogsLimit () {
    return Api().get('/getLogsLimit')
  },
  getLogs () {
    return Api().get('/getLogs')
  },
  openManualOpen (guid) {
    return Api().post('/gateOpen', guid)
  },
  openManualClose (guid) {
    return Api().post('/gateClose', guid)
  },
  // Bentuk dokumen parking_log worker -> baris tabel
  toRow (log) {
    return {
      kode_rfid: log.rfidCode,
      nama: log.name,
      jam_masuk: fmt(log.entryTime),
      jam_keluar: fmt(log.exitTime)
    }
  }
}
