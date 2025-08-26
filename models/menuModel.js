// models/menuModel.js
const menu = [
{
    id: 1,
    name: 'แกงเขียวหวานไก่',
    category: 'ต้ม/แกง',
    description: 'แกงเขียวหวานรสกลมกล่อม หอมเครื่องแกงและกะทิเข้มข้น',
    price: 90,
    ingredients: 'ไก่ มะเขือพวง ใบโหระพา พริกแกงเขียวหวาน กะทิ',
    cookingTime: 25,
    difficulty: 'ปานกลาง',
    region: 'กลาง',
    image: '/images/green-curry.jpg'
},
{
    id: 2,
    name: 'ข้าวเหนียวมะม่วง',
    category: 'ของหวาน',
    description: 'ข้าวเหนียวนุ่มหอมกะทิ เสิร์ฟพร้อมมะม่วงสุกหวานฉ่ำ',
    price: 60,
    ingredients: 'ข้าวเหนียว มะม่วง กะทิ น้ำตาล เกลือ',
    cookingTime: 30,
    difficulty: 'ง่าย',
    region: 'กลาง',
    image: '/images/mango-sticky-rice.jpg'
},
{
    id: 3,
    name: 'ข้าวซอยไก่',
    category: 'ต้ม/แกง',
    description: 'ก๋วยเตี๋ยวแกงเหนือ หอมเครื่องเทศเข้มข้น โรยด้วยเส้นกรอบ',
    price: 85,
    ingredients: 'ไก่ เส้นข้าวซอย พริกแกง ขิง หอมแดง กะทิ',
    cookingTime: 35,
    difficulty: 'ปานกลาง',
    region: 'เหนือ',
    image: '/images/khao-soi.jpg'
}

];

module.exports = menu;