class Biodata {
    protected name: string
    protected age: number

    constructor(name: string, age: number) {
        this.name = name
        this.age = age
    }

    Intro(): string {
        return `hello, my name is ${this.name} and i am ${this.age} years old`
    }
}

class FullBiodata extends Biodata {
    constructor(name: string, age: number) {
        super(name, age)
    }

    fullIntro(): string {
        return `Full intro ${this.name}, ${this.age} tahun`
    }
}

export default Biodata

export { FullBiodata }