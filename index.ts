let nama: string = "Ahmed"
let daftarNilai: number[] = [50, 50]
let biodata: (string | number)[] = ["admin", 12]
let emptyArr: [] = []
console.log(daftarNilai)

// type annotation
let me: string = "string" // string
let num: number = 10 // number
let bool: boolean = true // boolean
let arr: string[] = ["string"] // array
let obj: { a: string, b: number } = { a: "string", b: 10 } // object
let union: string | null = "" // union


// type array of object
interface objItem {
    readonly id: number,
    item: string,
    price: number,
    stock?: number
}

let buku: objItem = {
    id: 1, item: "Buku", price: 3000, stock: 25
}

let pensil: objItem = {
    id: 2, item: "Pensil", price: 1000, stock: 5
}

let pulpen: objItem = {
    id: 3, item: "Pulpen", price: 2500
}

let items: objItem[] = [
    buku, pensil, pulpen
]

// Function
function Hello(): string {
    return "Hello world"
}

// Function with parameter
function Intro(name: string): string {
    return `Hello ${name}`
}

// Default function
function KelipatanNilai(num1: number, num2: number = 2): number {
    return num1 * num2
}

// Optional parameter
function dicountItem(price: number, discount?: number): number {
    return price - (discount || 0)
}

// Void function
function showMessage(message: string): void {
    console.log(message);
}

// Type Aliases
/* 
   Dapat menggunakan & untuk menggabungkan type
   Kelebihannya dapat menggunakan union atau |
*/
type User = {
    id: number,
    name: string,
    isActive: boolean
}

const Adi: User = {
    id: 1,
    name: "Adi",
    isActive: true
}

type Theme = "light" | "dark"

let theme: Theme

function setTheme(t: Theme) {
    theme = t
}

setTheme("light")

// Interface
/* 
   Kekurangan interface tidak dapat menggunakan union atau |
   Kelebihannya dapat mengabungkan type dengan deklarasi ulang
*/
interface IUser {
    id: number
    name: string
    age: number
}

const userData: IUser = {
    id: 1,
    name: "Kucing",
    age: 22
}

interface Bio {
    name: string
    age: number
}

interface FullBio extends Bio {
    biodata: string
    address: string
}

// Enum
enum Role {
    Admin,
    User,
    Guest
}

let userRole: Role = Role.Admin

enum Status {
    Success = 200,
    NotFound = 404,
    Error = 500
}

let statusResponse: Status = Status.Success

// Tuple
/*
   Menyimpan array dengan tipe data yang sudah ditentukan
*/
let Person: [string, number, ...string[]] = ["Kucing", 10, "Dog", "Moew"]

// import module
import min ,{ add, multiple } from "./mathUtils"

// Generic
/*
   Membuat tipe data menjadi dinamis
*/

// Generic Method
function getData<T>(value: T): T {
    return value
}
console.log(getData<string>("string"));
console.log(getData<number>(123));
console.log(getData<number[]>([1, 2, 3]));
console.log(getData<{name: string, age: number}>({name: "string", age: 25}));

function getLength<T extends {length: number}>(value: T): number {
    return value.length
}

console.log(getLength("string"))
console.log(getLength([1, 2, 3]))

//Generic Class
class List<T> {
    private items: T[] = []

    constructor(...items: T[]) {
        this.items = items
    }

    add(item: T) {
        this.items.push(item)
    }

    addMultiple(...items: T[]) {
        this.items.push(...items)
    }

    getAll(): T[] {
        return this.items
    }
}
let randomList = new List<string | number>(1, 2, 'three')
randomList.add(4)
randomList.addMultiple('five', 6, 7)
console.log(randomList.getAll());

// OOP
import Biodata, { FullBiodata } from "./BiodataClass"

const bioAdi = new Biodata("Udin", 25)
console.log(bioAdi.Intro());

const fullBio = new FullBiodata("Bio", 22)
console.log(fullBio.fullIntro());