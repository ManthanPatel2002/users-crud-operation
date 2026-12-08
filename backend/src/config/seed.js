import User from '../models/user.model.js';

// Static sample users (subset of https://jsonplaceholder.typicode.com/users)
const users = [
    { id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz', phone: '1-770-736-8031' },
    { id: 2, name: 'Ervin Howell', email: 'Shanna@melissa.tv', phone: '010-692-6593' },
    { id: 3, name: 'Clementine Bauch', email: 'Nathan@yesenia.net', phone: '1-463-123-4447' },
    { id: 4, name: 'Patricia Lebsack', email: 'Julianne.OConner@kory.org', phone: '493-170-9623' },
    { id: 5, name: 'Chelsey Dietrich', email: 'Lucio_Hettinger@annie.ca', phone: '(254)954-1289' },
    { id: 6, name: 'Mrs. Dennis Schulist', email: 'Karley_Dach@jasper.info', phone: '1-477-935-8478' },
    { id: 7, name: 'Kurtis Weissnat', email: 'Telly.Hoeger@billy.biz', phone: '210.067.6132' },
];

// Insert sample users only when the collection is empty
const seedUsers = async () => {
    const count = await User.countDocuments();
    if (count === 0) {
        await User.insertMany(users);
        console.log(`Seeded ${users.length} users`);
    }
};

export default seedUsers;
