require('dotenv').config(); // Load .env variables
const mongoose = require('mongoose');

async function main() {
  try {
    // Connect to MongoDB Atlas
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB Atlas!');

    // 1️⃣ Create Person Schema
    const personSchema = new mongoose.Schema({
      name: { type: String, required: true },
      age: Number,
      favoriteFoods: [String], // Array of strings
    });

    // Create Person model
    const Person = mongoose.model('Person', personSchema);

    // 2️⃣ Create and Save One Record
    const johnDoe = new Person({
      name: 'John Doe',
      age: 30,
      favoriteFoods: ['pizza', 'burrito'],
    });

    const savedPerson = await johnDoe.save();
    console.log('Saved person:', savedPerson);

    // 3️⃣ Create Many Records
    const arrayOfPeople = [
      { name: 'Mary', age: 25, favoriteFoods: ['sushi'] },
      { name: 'Steve', age: 28, favoriteFoods: ['burger', 'fries'] },
      { name: 'Mary', age: 32, favoriteFoods: ['pasta'] },
    ];

    const createdPeople = await Person.create(arrayOfPeople);
    console.log('Created multiple people:', createdPeople);

    // 4️⃣ Find People by Name
    const marys = await Person.find({ name: 'Mary' });
    console.log('People named Mary:', marys);

    // 5️⃣ Find One Person by Favorite Food
    const burritoLover = await Person.findOne({ favoriteFoods: 'burrito' });
    console.log('Person who likes burrito:', burritoLover);

    // 6️⃣ Classic Update (Find, Edit, Save)
    if (burritoLover) {
      burritoLover.favoriteFoods.push('hamburger');
      const updatedPerson = await burritoLover.save();
      console.log('Updated person with hamburger:', updatedPerson);
    }

    // 7️⃣ Find One and Update Age
    const updatedJohn = await Person.findOneAndUpdate(
      { name: 'John Doe' },
      { age: 20 },
      { returnDocument: 'after' } 
    );
    console.log('Updated John Doe age to 20:', updatedJohn);

    // 8️⃣ Delete One Person by ID
    if (createdPeople[0]) {
      const removed = await Person.findByIdAndDelete(createdPeople[0]._id);
      console.log('Removed person by ID:', removed);
    }

    // 9️⃣ Delete Many People Named "Mary"
    const deletedMarys = await Person.deleteMany({ name: 'Mary' });
    console.log('Deleted people named Mary:', deletedMarys);

    // 🔟 Chain Search Query Helpers
    const peopleWhoLikeBurritos = await Person.find({ favoriteFoods: 'burrito' })
      .sort({ name: 1 })   // Sort by name ascending
      .limit(2)            // Limit to 2 results
      .select('-age')      // Exclude age field
      .exec();

    console.log('People who like burritos:', peopleWhoLikeBurritos);

    // Close connection
    await mongoose.connection.close();
    console.log('Connection closed!');
  } catch (err) {
    console.error('Error:', err);
  }
}

// Run main function
main();