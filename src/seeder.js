const mongoose = require('mongoose');
const Cinema = require('./app/models/Cinema');
const Room = require('./app/models/Room');
const Food = require('./app/models/Food');
const Showtime = require('./app/models/Showtime');
const Film = require('./app/models/Film');

// Kết nối database
mongoose.connect('mongodb://localhost:27017/films')
  .then(() => console.log('Đã kết nối MongoDB'))
  .catch(err => console.error('Lỗi kết nối MongoDB:', err));

// Xóa dữ liệu cũ (tuỳ chọn)
const clearDatabase = async () => {
  await Cinema.deleteMany({});
  await Room.deleteMany({});
  await Food.deleteMany({});
  await Showtime.deleteMany({});
  console.log('Đã xóa dữ liệu cũ');
}

// Thêm dữ liệu mới
const seedDatabase = async () => {
  try {
    // 1. Thêm rạp
    const cinemas = await Cinema.insertMany([
      {
        name: "Galaxy Nguyễn Du",
        address: "116 Nguyễn Du, Q.1, TP.HCM",
        phone: "028 3823 5235"
      },
      {
        name: "Galaxy Tân Bình",
        address: "246 Nguyễn Hồng Đào, Q.Tân Bình, TP.HCM",
        phone: "028 3849 4567"
      },
      {
        name: "Galaxy Kinh Dương Vương",
        address: "718bis Kinh Dương Vương, Q.6, TP.HCM",
        phone: "028 3755 2958"
      },
      {
        name: "Galaxy Quang Trung",
        address: "847 Quang Trung, P.12, Q.Gò Vấp, TP.HCM",
        phone: "028 3989 4567"
      }
    ]);
    console.log('Đã thêm rạp');

    // 2. Thêm phòng chiếu
    const galaxyNguyenDu = cinemas.find(c => c.name === "Galaxy Nguyễn Du")._id;
    const galaxyTanBinh = cinemas.find(c => c.name === "Galaxy Tân Bình")._id;
    const galaxyKDV = cinemas.find(c => c.name === "Galaxy Kinh Dương Vương")._id;
    const galaxyQuangTrung = cinemas.find(c => c.name === "Galaxy Quang Trung")._id;

    const rooms = await Room.insertMany([
      {
        name: "Phòng 1",
        cinemaId: galaxyNguyenDu,
        seatLayout: [
          ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10"],
          ["B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8", "B9", "B10"],
          ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9", "C10"],
          ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10"],
          ["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "E9", "E10"],
          ["F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10"],
          ["G1", "G2", "G3", "G4", "G5", "G6", "G7", "G8", "G9", "G10"],
          ["H1", "H2", "H3", "H4", "H5", "H6", "H7", "H8", "H9", "H10"]
        ]
      },
      {
        name: "Phòng 2",
        cinemaId: galaxyNguyenDu,
        seatLayout: [
          ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8"],
          ["B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8"],
          ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"],
          ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8"],
          ["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8"],
          ["F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8"]
        ]
      },
      {
        name: "Phòng 1",
        cinemaId: galaxyTanBinh,
        seatLayout: [
          ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10"],
          ["B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8", "B9", "B10"],
          ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9", "C10"],
          ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10"],
          ["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "E9", "E10"],
          ["F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10"]
        ]
      },
      {
        name: "Phòng 1",
        cinemaId: galaxyKDV,
        seatLayout: [
          ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10"],
          ["B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8", "B9", "B10"],
          ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9", "C10"],
          ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10"],
          ["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "E9", "E10"]
        ]
      },
      {
        name: "Phòng 1",
        cinemaId: galaxyQuangTrung,
        seatLayout: [
          ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10"],
          ["B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8", "B9", "B10"],
          ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9", "C10"],
          ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10"],
          ["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "E9", "E10"],
          ["F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10"],
          ["G1", "G2", "G3", "G4", "G5", "G6", "G7", "G8", "G9", "G10"]
        ]
      }
    ]);
    console.log('Đã thêm phòng chiếu');

    // 3. Thêm đồ ăn/combo
    const foods = await Food.insertMany([
      {
        name: "Combo Đôi",
        description: "2 bắp lớn + 2 nước lớn",
        imageUrl: "/img/combo1.jpg",
        price: 145000
      },
      {
        name: "Combo Gia Đình",
        description: "1 bắp lớn + 4 nước vừa + 1 snack",
        imageUrl: "/img/combo2.jpg",
        price: 199000
      },
      {
        name: "Combo Cá Nhân",
        description: "1 bắp vừa + 1 nước vừa",
        imageUrl: "/img/combo3.jpg",
        price: 85000
      },
      {
        name: "Combo Vip",
        description: "1 bắp lớn + 2 nước lớn + 1 snack đặc biệt",
        imageUrl: "/img/combo4.jpg",
        price: 179000
      },
      {
        name: "Bắp Caramel",
        description: "Bắp rang caramel cỡ lớn",
        imageUrl: "/img/popcorn.jpg",
        price: 55000
      }
    ]);
    console.log('Đã thêm combo đồ ăn');

    // 4. Thêm suất chiếu
    // Lấy ID phim đầu tiên trong database
    const film = await Film.findOne({});
    if (!film) {
      console.log('Không tìm thấy phim nào trong database. Hãy thêm phim trước!');
      return;
    }

    // Lấy ID của các phòng
    const room1NguyenDu = rooms.find(r => r.name === "Phòng 1" && r.cinemaId.equals(galaxyNguyenDu))._id;
    const room2NguyenDu = rooms.find(r => r.name === "Phòng 2" && r.cinemaId.equals(galaxyNguyenDu))._id;
    const roomTanBinh = rooms.find(r => r.cinemaId.equals(galaxyTanBinh))._id;

    // Tạo suất chiếu
    const today = new Date();
    const showtimes = [];

    // Thời gian chiếu
    const showTimes = ["10:00", "13:15", "15:45", "18:15", "20:30"];

    // Tạo suất chiếu cho 5 ngày
    for (let i = 0; i < 5; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      
      // Với mỗi khung giờ
      showTimes.forEach(time => {
        const [hours, minutes] = time.split(":");
        const showtime = new Date(date);
        showtime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        
        showtimes.push({
          movieId: film._id,
          cinemaId: galaxyNguyenDu,
          roomId: i % 2 === 0 ? room1NguyenDu : room2NguyenDu,
          startTime: showtime,
          price: 90000,
          format: i % 3 === 0 ? "3D" : "2D"
        });
      });
    }

    // Thêm suất chiếu cho Galaxy Tân Bình
    showTimes.forEach(time => {
      const [hours, minutes] = time.split(":");
      const showtime = new Date(today);
      showtime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      showtimes.push({
        movieId: film._id,
        cinemaId: galaxyTanBinh,
        roomId: roomTanBinh,
        startTime: showtime,
        price: 85000,
        format: "2D"
      });
    });

    await Showtime.insertMany(showtimes);
    console.log('Đã thêm suất chiếu');

    console.log('Đã hoàn tất thêm dữ liệu mẫu');
    process.exit();

  } catch (error) {
    console.error('Lỗi khi thêm dữ liệu:', error);
    process.exit(1);
  }
}

// Chạy script
const runSeeder = async () => {
  await clearDatabase();
  await seedDatabase();
}

runSeeder();