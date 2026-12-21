<template>
  <b-container class="mt-5">
    <div class="posts m10">
      <b-container class="bv-example-row">
        <b-row class="mt-5">
          <b-col>
            <b-card title="Logs">
              <b-table striped hover :items="logs" :fields="fields">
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
      logs: [],
      fields: [
        {
          key: 'kode_rfid'
        },
        {
          key: 'nama'
        },
        {
          key: 'jam_masuk'
        },
        {
          key: 'jam_keluar'
        }
      ]
    }
  },
  methods: {
    getLogs: async function () {
      try {
        const response = await LogsService.getLogs()
        this.logs = response.data.data.map(LogsService.toRow)
      } catch (error) {
        this.logs = []
      }
    }
  },
  mounted () {
    this.getLogs()
  }
}
</script>
