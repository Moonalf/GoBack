/* 汇总入口：每年的演出细节拆分在同目录的 showusDetail<年份>.ts 中维护 */
import y2015 from './showusDetail2015-2016'
import y2016 from './showusDetail2016-2017'
import y2017 from './showusDetail2017-2018'
import y2018 from './showusDetail2018-2019'
import y2019 from './showusDetail2019-2020'
import y2020 from './showusDetail2020-2021'
import y2021 from './showusDetail2021-2022'
import y2022 from './showusDetail2022-2023'
import y2023 from './showusDetail2023-2024'
import y2024 from './showusDetail2024-2025'
import y2025 from './showusDetail2025-2026'
import y2026 from './showusDetail2026-2027'

const showus = [
  y2015,
  y2016,
  y2017,
  y2018,
  y2019,
  y2020,
  y2021,
  y2022,
  y2023,
  y2024,
  y2025,
  y2026,
].reverse()

export default showus
