// Generates 20 rooms on 4 floors (5 rooms per floor)
export function generateRooms() {
  const rooms = [];
  let id = 1;

  for (let floor = 1; floor <= 4; floor++) {
    for (let room = 1; room <= 5; room++) {
      rooms.push({
        id,
        floor,
        roomNumber: `${floor}0${room}`,
        isBooked: false,
      });
      id++;
    }
  }

  return rooms;
}

// Finds the best set of rooms to book together
export function findBestRooms(rooms, count) {
  const availableRooms = rooms.filter((r) => !r.isBooked);

  if (availableRooms.length < count) return null;

  // Group rooms by floor
  const floors = {};
  for (const room of availableRooms) {
    if (!floors[room.floor]) floors[room.floor] = [];
    floors[room.floor].push(room);
  }

  // Try to find rooms on the same floor
  for (const floor in floors) {
    if (floors[floor].length >= count) {
      return floors[floor].slice(0, count).map((r) => r.id);
    }
  }

  // Otherwise, return closest available rooms
  return availableRooms.slice(0, count).map((r) => r.id);
}
