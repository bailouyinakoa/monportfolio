import Image,{StaticImageData} from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card";
import { Button } from "../button";

type Props={
    image:StaticImageData
    url:string
    title:string
    organisation:string
    date:string

}

export default function Certificat({image,url,title,organisation,date}:Props){


    return(
        <Card className="w-full  md:w-1/4 lg:w-1/4">
            <CardTitle className="ms-1">{title}</CardTitle>
            <CardDescription className="ms-1">
                <h3><b>Délivré par:</b> {organisation}</h3>
                <h3><b>le:</b> {date}</h3>
            </CardDescription>
            <CardContent className="w-full aspect-[4/3] relative">
                <Image className=" rounded-2xl" src={image} alt={title}></Image>
            </CardContent>
            <CardFooter>
                <Button className="bg-blue-600" variant={"default"}>
                    <a href={url}>Voir le certificat</a>
                </Button>
            </CardFooter>
        </Card>
    )
}