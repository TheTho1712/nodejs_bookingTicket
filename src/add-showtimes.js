const mongoose = require('mongoose');
const Film = require('./app/models/Film');
const Cinema = require('./app/models/Cinema');
const Room = require('./app/models/Room');
const Showtime = require('./app/models/Showtime');

// Kết nối database
mongoose.connect('mongodb://localhost:27017/films')
  .then(() => console.log('Đã kết nối MongoDB'))
  .catch(err => console.error('Lỗi kết nối MongoDB:', err));

async function createShowtimesForAllFilms() {
  try {
    // Lấy tất cả phim đang chiếu
    const films = await Film.find({ status: 'Now Showing' });
    if (films.length === 0) {
      console.log("Không tìm thấy phim nào với trạng thái 'Now Showing'");
      return;
    }
    
    // Lấy tất cả rạp
    const cinemas = await Cinema.find({});
    if (cinemas.length === 0) {
      console.log("Không tìm thấy rạp nào");
      return;
    }
    
    // Tạo phòng và lịch chiếu cho mỗi rạp
    for (const cinema of cinemas) {
      let room = await Room.findOne({ cinemaId: cinema._id });
      
      if (!room) {
        console.log(`Không tìm thấy phòng cho rạp ${cinema.name}, sẽ tạo mới`);
        continue;
      }
      
      // Tạo lịch chiếu cho mỗi phim tại rạp này
      for (const film of films) {
        const showtimes = [];
        const today = new Date();
        
        // Thời gian chiếu
        const showTimes = ["10:00", "13:15", "15:45", "18:15", "20:30"];
        
        // Tạo lịch chiếu cho 5 ngày tới
        for (let i = 0; i < 5; i++) {
          const date = new Date(today);
          date.setDate(date.getDate() + i);
          
          showTimes.forEach(time => {
            const [hours, minutes] = time.split(":");
            const showtime = new Date(date);
            showtime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
            
            showtimes.push({
              movieId: film._id,
              cinemaId: cinema._id,
              roomId: room._id,
              startTime: showtime,
              price: 90000,
              format: i % 3 === 0 ? "3D" : "2D"
            });
          });
        }
        
        // Kiểm tra nếu đã có lịch chiếu cho phim này tại rạp này
        const existingShowtimes = await Showtime.find({
          movieId: film._id,
          cinemaId: cinema._id
        });
        
        if (existingShowtimes.length > 0) {
          console.log(`Đã có ${existingShowtimes.length} lịch chiếu cho phim "${film.title}" tại rạp ${cinema.name}`);
        } else {
          // Thêm các lịch chiếu mới
          await Showtime.insertMany(showtimes);
          console.log(`Đã tạo ${showtimes.length} lịch chiếu cho phim "${film.title}" tại rạp ${cinema.name}`);
        }
      }
    }
    
    console.log("Hoàn tất việc tạo lịch chiếu");
    process.exit();
  } catch (error) {
    console.error("Lỗi khi tạo lịch chiếu:", error);
    process.exit(1);
  }
}

createShowtimesForAllFilms();