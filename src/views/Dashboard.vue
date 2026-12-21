<template>
  <b-container class="mt-5">
    <div class="posts m10">
      <b-container class="bv-example-row">
        <b-row>
          <b-col>
            <b-form-input v-model="gateOpenGuid" placeholder="Enter GUID Open"></b-form-input>
            <b-button @click="gateManualOpen()">Open Gate</b-button>
          </b-col>
          <b-col>
            <b-form-input v-model="gateCloseGuid" placeholder="Enter GUID Close"></b-form-input>
            <b-button @click="gateManualClose()">Close Gate</b-button>
          </b-col>
        </b-row>
        <b-row>
          <b-col>
            <b-card title="Parking Masuk">
              <b-table striped hover :items="parkingIn" :fields="fieldsParkingIn">
                </b-table>
            </b-card>
          </b-col>
          <b-col>
            <b-card title="Parking Keluar">
              <b-table striped hover :items="parkingOut" :fields="fieldsParkingOut">
              </b-table>
            </b-card>
          </b-col>
        </b-row>
      </b-container>
    </div>
  </b-container>
</template>
<script>
import LogsService from '../services/LogsServices'
export default {
  data () {
    return {
      gateOpenGuid: '',
      gateCloseGuid: '',
      parkingIn: [],
      parkingOut: [],
      fieldsParkingOut: [
        {
          key: 'kode_rfid'
        },
        {
          key: 'nama'
        },
        {
          key: 'jam_keluar'
        }
      ],
      fieldsParkingIn: [
        {
          key: 'kode_rfid'
        },
        {
          key: 'nama'
        },
        {
          key: 'jam_masuk'
        }
      ]
    }
  },
  methods: {
    gateManualOpen: async function () {
      try {
        const data = {
          guid: this.gateOpenGuid
        }
        await LogsService.openManualOpen(data)
      } catch (error) {

      }
    },
    gateManualClose: async function () {
      try {
        const data = {
          guid: this.gateCloseGuid
        }
        await LogsService.openManualClose(data)
      } catch (error) {

      }
    },
    getLogs: async function () {
      try {
        const response = await LogsService.getLogsLimit()
        const rows = response.data.data.map(LogsService.toRow)
        this.parkingIn = rows
        this.parkingOut = rows.filter(r => r.jam_keluar !== null)
      } catch (error) {
        this.parkingIn = []
        this.parkingOut = []
      }
    }
  },
  mounted () {
    this.getLogs()
    this.timer = setInterval(this.getLogs, 5000)
  },
  beforeDestroy () {
    clearInterval(this.timer)
  }
}
</script>
