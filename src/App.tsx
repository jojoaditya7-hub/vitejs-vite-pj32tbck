import { useState } from 'react'

export default function InputParameterJsonForm() {
  const [tanggalAwal, setTanggalAwal] = useState('2019-01-15')
  const [tanggalAkhir, setTanggalAkhir] = useState('2019-01-21')

  const handleTanggalAwalChange = (value: string) => {
    setTanggalAwal(value)

    if (value) {
      const startDate = new Date(value)
      startDate.setDate(startDate.getDate() + 7)

      const year = startDate.getFullYear()
      const month = String(startDate.getMonth() + 1).padStart(2, '0')
      const day = String(startDate.getDate()).padStart(2, '0')

      setTanggalAkhir(`${year}-${month}-${day}`)
    }
  }

  const getMaxTanggalAkhir = () => {
    if (!tanggalAwal) return ''

    const startDate = new Date(tanggalAwal)
    startDate.setDate(startDate.getDate() + 7)

    const year = startDate.getFullYear()
    const month = String(startDate.getMonth() + 1).padStart(2, '0')
    const day = String(startDate.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  const formatDisplayDate = (value: string) => {
    if (!value) return ''

    const [year, month, day] = value.split('-')
    return `${day}/${month}/${year}`
  }
  const [showGrid, setShowGrid] = useState(false)
  const [selectedMenu, setSelectedMenu] = useState('form')
  const [selectedRows, setSelectedRows] = useState<number[]>([])
  const [formData, setFormData] = useState({
    tanggalAwal: '',
    tanggalAkhir: '',
    kodeAhass: '08138',
    noWorkOrder: '',
    noHandphone: ''
  })

  const dummyData = [
    {
      id: 1,
      noWo: 'WO/08138/18/12/123',
      noFormSa: 'FSA/2026/0001',
      tglService: '12/05/2026',
      noPolisi: 'L 1234 AB',
      noRangka: 'MH1JBK123FK123456',
      noMesin: 'JBK1E1234567',
      noNjb: 'NJB/2026/0001',
      tglNjb: '12/05/2026',
      noNsc: 'NSC/2026/0001',
      tglNsc: '13/05/2026'
    },
    {
      id: 2,
      noWo: 'WO/08138/18/12/124',
      noFormSa: 'FSA/2026/0002',
      tglService: '13/05/2026',
      noPolisi: 'W 5678 CD',
      noRangka: 'MH1JBK123FK654321',
      noMesin: 'JBK1E7654321',
      noNjb: 'NJB/2026/0002',
      tglNjb: '13/05/2026',
      noNsc: 'NSC/2026/0002',
      tglNsc: '14/05/2026'
    }
  ]

  const handleSubmit = () => {
    const noWorkOrder = document.getElementById('noWorkOrder') as HTMLInputElement
    const noHandphone = document.getElementById('noHandphone') as HTMLInputElement

    setFormData({
      tanggalAwal,
      tanggalAkhir,
      kodeAhass: '08138',
      noWorkOrder: noWorkOrder?.value || '',
      noHandphone: noHandphone?.value || ''
    })

    setSelectedMenu('grid')
    setShowGrid(true)
  }

  const handleCheckboxChange = (id: number) => {
    setSelectedRows((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    )
  }

  const handleReset = () => {
    const tanggalAwal = document.getElementById('tanggalAwal') as HTMLInputElement
    const tanggalAkhir = document.getElementById('tanggalAkhir') as HTMLInputElement
    const noWorkOrder = document.getElementById('noWorkOrder')
    const noHandphone = document.getElementById('noHandphone')

    if (tanggalAwal) {
      tanggalAwal.value = ''
      setTanggalAwal('')
    }
    if (tanggalAkhir) {
      tanggalAkhir.value = ''
      setTanggalAkhir('')
    }
    if (noWorkOrder) noWorkOrder.value = ''
    if (noHandphone) noHandphone.value = ''
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      {selectedMenu === 'form' && (
        <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-visible">
          <div className="bg-orange-500 px-8 py-6">
            <h1 className="text-3xl font-bold text-white">
              Ambil Data NSC dan NJB DGI
            </h1>
            <p className="text-orange-100 mt-2 text-sm">
              Input parameter untuk pencarian data Work Order dan Dealer
            </p>
          </div>

          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative group">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Tanggal Awal <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <input
                  id="tanggalAwal"
                  type="date"
                  value={tanggalAwal}
                  onChange={(e) => handleTanggalAwalChange(e.target.value)}
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
                />

                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-900 pointer-events-none bg-white px-1">
                  {formatDisplayDate(tanggalAwal)}
                </div>
              </div>

              <div className="absolute left-0 top-full mt-2 hidden group-hover:block z-20 w-80 rounded-2xl bg-slate-800 text-white text-xs p-4 shadow-2xl leading-6">
                Datepicker • Format tampilan: dd/MM/yyyy • Format API: yyyy/MM/dd 00:00:00 • Maksimal range 7 hari
              </div>
            </div>

            <div className="relative group">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Tanggal Akhir
              </label>

              <div className="relative">
                <input
                  id="tanggalAkhir"
                  type="date"
                  value={tanggalAkhir}
                  min={tanggalAwal}
                  max={getMaxTanggalAkhir()}
                  onChange={(e) => setTanggalAkhir(e.target.value)}
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
                />

                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-900 pointer-events-none bg-white px-1">
                  {formatDisplayDate(tanggalAkhir)}
                </div>
              </div>

              <div className="absolute left-0 top-full mt-2 hidden group-hover:block z-20 w-80 rounded-2xl bg-slate-800 text-white text-xs p-4 shadow-2xl leading-6">
                Datepicker • Format tampilan: dd/MM/yyyy • Format API: yyyy/MM/dd 23:59:59 • Maksimal range 7 hari
              </div>
            </div>

            <div className="relative group">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Kode AHASS <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                defaultValue="08138"
                disabled
                className="w-full rounded-2xl border border-slate-200 bg-slate-100 text-slate-500 px-4 py-3 text-sm cursor-not-allowed"
              />

              <div className="absolute left-0 top-full mt-2 hidden group-hover:block z-20 w-80 rounded-2xl bg-slate-800 text-white text-xs p-4 shadow-2xl leading-6">
                Kode AHASS otomatis terisi berdasarkan user login
              </div>
            </div>

            <div className="relative group">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                No. Work Order
              </label>

              <input
                id="noWorkOrder"
                type="text"
                defaultValue="WO/08138/18/12/123"
                placeholder="Input No Work Order"
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />

              <div className="absolute left-0 top-full mt-2 hidden group-hover:block z-20 w-80 rounded-2xl bg-slate-800 text-white text-xs p-4 shadow-2xl leading-6">
                Jika No. Work Order kosong maka sistem akan menampilkan tanda (-)
              </div>
            </div>

            <div className="md:col-span-2 relative group">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                No. Handphone
              </label>

              <input
                id="noHandphone"
                type="text"
                inputMode="numeric"
                defaultValue="08123456789"
                placeholder="Input No. Handphone"
                onInput={(e) => {
                  const target = e.target as HTMLInputElement
                  target.value = target.value.replace(/[^0-9]/g, '')
                }}
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />

              <div className="absolute left-0 top-full mt-2 hidden group-hover:block z-20 w-80 rounded-2xl bg-slate-800 text-white text-xs p-4 shadow-2xl leading-6">
                No. Handphone hanya bisa diisi angka
                <br />
                <br />
                Jika No. Handphone kosong maka sistem akan menampilkan tanda (-)
              </div>
            </div>
          </div>

          <div className="px-8 pt-2 pb-4">
            <p className="text-sm text-slate-600">
              <span className="text-red-500 font-bold">*</span> Wajib diisi
            </p>
          </div>

          <div className="bg-slate-50 px-8 py-5 border-t border-slate-200 flex items-center justify-end gap-4">
            <div className="flex gap-4">
              <div className="relative inline-block group">
                <button
                  onClick={handleReset}
                  className="min-w-[120px] px-6 py-3 rounded-2xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100 transition"
                >
                  Reset
                </button>

                <div className="absolute left-0 bottom-16 hidden group-hover:block z-50 w-96 rounded-2xl bg-slate-800 text-white text-xs p-4 shadow-2xl leading-6 text-left whitespace-normal">
                  Saat tombol Reset ditekan, seluruh parameter akan kosong kecuali Kode AHASS.
                </div>
              </div>

              <div className="relative inline-block group">
                <button
                  onClick={handleSubmit}
                  className="min-w-[120px] px-6 py-3 rounded-2xl bg-orange-500 text-white font-semibold shadow-lg hover:bg-orange-600 transition"
                >
                  Submit
                </button>

                <div className="absolute right-0 bottom-16 hidden group-hover:block z-20 w-[420px] rounded-2xl bg-slate-800 text-white text-xs p-4 shadow-2xl leading-6 text-left">
                  • Data WO dan NSC NJB yang ditarik yaitu data yang sudah jadi NSC dan NJB.
                  <br />
                  <br />
                  • Jika PKB dengan Uang Muka sebelumnya sudah ditarik, maka PKB tersebut tidak perlu ditarik ulang jika sudah jadi NSC dan NJB nya. Cukup NSC dan NJB saja.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showGrid && selectedMenu === 'grid' && (
        <div className="w-full max-w-7xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-orange-500 px-8 py-6 border-b border-orange-600">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  List Data NSC dan NJB
                </h2>
                <p className="text-sm text-orange-100 mt-1">
                  List data Work Order yang sudah memiliki NSC dan NJB
                </p>
              </div>
            </div>
          </div>

          <div className="px-8 py-5 bg-orange-50 border-b border-orange-100">
            <div className="grid grid-cols-[1fr_auto] gap-8 items-end">

              <div className="flex flex-wrap items-start gap-x-12 gap-y-4 text-sm">

                <div>
                  <p className="text-slate-500">Tanggal Awal</p>
                  <p className="font-semibold text-slate-800">
                    {formatDisplayDate(formData.tanggalAwal)}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Tanggal Akhir</p>
                  <p className="font-semibold text-slate-800">
                    {formatDisplayDate(formData.tanggalAkhir)}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Kode AHASS</p>
                  <p className="font-semibold text-slate-800">
                    {formData.kodeAhass}
                  </p>
                </div>

                <div className="relative group">
                  <p className="text-slate-500">No. Work Order</p>
                  <p className="font-semibold text-slate-800">
                    {formData.noWorkOrder || '-'}
                  </p>

                  <div className="absolute left-0 top-full mt-2 hidden group-hover:block z-20 w-72 rounded-2xl bg-slate-800 text-white text-xs p-4 shadow-2xl leading-6">
                    Jika parameter kosong maka valuenya -
                  </div>
                </div>

                <div className="relative group">
                  <p className="text-slate-500">No. Handphone</p>
                  <p className="font-semibold text-slate-800">
                    {formData.noHandphone || '-'}
                  </p>

                  <div className="absolute left-0 top-full mt-2 hidden group-hover:block z-20 w-72 rounded-2xl bg-slate-800 text-white text-xs p-4 shadow-2xl leading-6">
                    Jika parameter kosong maka valuenya -
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedMenu('form')}
                  className="h-12 min-w-[120px] rounded-2xl border border-orange-200 bg-white px-6 font-semibold text-orange-600 shadow-sm transition hover:bg-orange-50"
                >
                  Kembali
                </button>

                <button
                  disabled={selectedRows.length === 0}
                  className={`h-12 min-w-[120px] rounded-2xl px-6 font-semibold shadow-lg transition ${
                    selectedRows.length > 0
                      ? 'bg-orange-500 text-white hover:bg-orange-600'
                      : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Submit
                </button>
              </div>
                
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-4 py-4 border-b border-slate-200 text-center">
                    <input type="checkbox" />
                  </th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-center">No.</th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-left">No. Work Order</th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-left">No. Form SA</th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-left">Tgl Service</th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-left">No. Polisi</th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-left">No. Rangka</th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-left">No. Mesin</th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-left">No. NJB</th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-left">Tgl NJB</th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-left">No. NSC</th>
                  <th className="px-4 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700 text-left">Tgl NSC</th>
                </tr>
              </thead>

              <tbody>
                {dummyData.map((item, index) => (
                  <tr key={item.id} className="hover:bg-orange-50 transition">
                    <td className="px-4 py-4 border-b border-slate-200 text-center">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(item.id)}
                        onChange={() => handleCheckboxChange(item.id)}
                        className="w-4 h-4 accent-orange-500"
                      />
                    </td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm text-center">{index + 1}</td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm whitespace-nowrap">{item.noWo}</td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm whitespace-nowrap">{item.noFormSa}</td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm whitespace-nowrap">{item.tglService}</td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm whitespace-nowrap">{item.noPolisi}</td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm whitespace-nowrap">{item.noRangka}</td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm whitespace-nowrap">{item.noMesin}</td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm whitespace-nowrap">{item.noNjb}</td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm whitespace-nowrap">{item.tglNjb}</td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm whitespace-nowrap">{item.noNsc}</td>
                    <td className="px-4 py-4 border-b border-slate-200 text-sm whitespace-nowrap">{item.tglNsc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
