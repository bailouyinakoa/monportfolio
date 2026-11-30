import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import kanidak from "@/src/kanidak.png";
import facebook from "@/src/facebook.png"
import git from "@/src/git.svg"
import gmail from "@/src/gmail.svg"
import link from "@/src/link.png"
import what from "@/src/what.png"
import cs50 from "@/src/certificats/cs50.jpg"
import algo from "@/src/certificats/algo.png"
import saylor from "@/src/certificats/saylor.jpg"


import { AsteriskIcon, Dot, GitCommitIcon, GitGraphIcon, GitMergeIcon, Pointer, Section } from "lucide-react";
import LinkWidget from "@/components/ui/widget/Link";
import { Button } from "@/components/ui/button";
import Certificat from "@/components/ui/widget/certificat";
export default function Page(){
    return (
        <main>

            <section>
                <Card className="m-1">
                    <CardContent className="flex flex-wrap item-center gap-4 p-4 sm:p6">
                        <Image className="object-cover rounded-2xl w-36 sm:w-44" src={kanidak} 
                                    alt="Bailou Yinakoa" />
                        <div className="flex-1 basis-64">
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">BAILOU Yinakoa</h1>
                                <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-700">Développeur full&#8209;stack</p>
                                <p className="mt-2 text-sm sm:text-base md:text-lg text-gray-700">
                                    Passionné par le code propre et les projets qui résolvent de vrais problèmes
                                </p>
                            <div className="mt-4 flex flex-wrap gap-3">
                                <LinkWidget link="" image={git} title="Github"/>
                                <LinkWidget link="" image={link} title="LinkedIn"/>
                                <LinkWidget link="" image={gmail} title="E-Mail"/>
                                <LinkWidget link="" image={what} title="WhatsApp"/>
                                <LinkWidget link="" image={facebook} title="Facebook"/>
                            </div> 
                            <div className="mt-4 flex flex-wrap gap-3">
                                <Button  className="bg-blue-500">
                                    <a href="#mesProject">Voir mes Project</a>
                                </Button>
                                <Button className="bg-green-500">
                                    <a href="#meContacter">Me contacter</a>
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>    
            </section>
            <section id="mesProject">
                <Card className="m-1">
                    <CardContent >
                        <div className="flex flex-wrap gap-4 p-4 sm:p6">
                            <div className=" flex-1 bg-gray-40" id="aPropos">
                                <h2 className="mb-4 text-2xl md:text-3xl fond-bold text-gray-800">
                                    À propos de moi
                                </h2>
                                <p className="mt-2 text-base md:text-lg leading-relaxed text-gray-700">
                                    Je m'appelle Yinakoa BAILOU, je suis développeur full-stack passionné par la création d'application web et mobile utiles et bien condtruites.Je travaille principalement avec flutter+DjangoRestframework pour les application mobile et Next.js+Node.js du design de l'interface jusqu'à la base de données.

                                    Ce qui me motive c'est de transformer une iée en un produit qui fonctionne vraiment et qui resout un problème.J'accorde une grande importance à un code propre,lisible et maintenable.

                                    Acctuellement,je recherche un stage et des missions freelance où je pourrai progresser et contribuer à des project concrets.
                                </p>
                            </div>

                            <div className="bg-gray-40 " id="projets">
                                <h2 className="mb-4 text-2xl md:text-3xl fond-bold text-gray-800">
                                    Compétences
                                </h2>
                                <div className="mb-4 ms-5 text-xl md:text-xl fond-semibold text-gray-800">
                                    <div className="flex">
                                        <AsteriskIcon></AsteriskIcon> Langages de programmation
                                    </div>
                                    <h2 className="">Python</h2>
                                    <h2 className="">dart</h2>
                                    <h2 className="">C</h2>
                                    <h2 className="">java</h2>
                                    <h2 className="">javaScript</h2>
                                </div>
                                <div className="mb-4 ms-5 text-xl md:text-xl fond-semibold text-gray-800">
                                <div className="flex">
                                        <AsteriskIcon></AsteriskIcon> Frameworks
                                    </div>
                                    <h2 className="">Django</h2>
                                    <h2 className="">Flutter</h2>
                                    <h2 className="">Next.js</h2>
                                </div>

                            </div>

                        </div>
                        
                        <div className="bg-gray-40" id="aPropos">
                            <h2 className="mb-4 text-2xl md:text-3xl fond-bold text-gray-800">
                                Projets
                            </h2>
                            <div className="flex flex-wrap gap-6">
                                <Card className="w-full  md:w-1/2 lg:w-1/4 h-60 ">
                                    <CardTitle>CTK-Station</CardTitle>
                                </Card>
                                <Card className="w-full  md:w-1/2 lg:w-1/4 h-60"></Card>
                                <Card className="w-full  md:w-1/2 lg:w-1/4 h-60"></Card>
                                <Card className="w-full  md:w-1/2 lg:w-1/4 h-60"></Card>
                                <Card className="w-full  md:w-1/2 lg:w-1/4 h-60"></Card>

                            </div>
                        </div>
                        <div >
                            <h2 className="mb-4 text-2xl md:text-3xl fond-bold text-gray-800">
                                Formations et certifications
                            </h2>
                            <div className="flex flex-wrap gap-4">
                            <Certificat title="CS50" image={cs50}url="https://cs50.harvard.edu/certificates/8a69ca13-ca35-4a0e-89e6-0df0909f29af" date="4 juillet 2026" organisation="CS50-Harvard"></Certificat>
                            <Certificat title="algo" image={algo}url="https://cursa.app/fr/mon-certificat/cert76c378551b4149a19a16d1656194d110" date="7 juillet 2026" organisation="Cursa"></Certificat>

                            <Certificat title="Saylor" image={saylor}url="https://learn.saylor.org/admin/tool/certificate/index.php?code=9308733390YB" date="16 octobre 2025" organisation="Saylor"></Certificat>

                            </div>
                        </div>
                    </CardContent>
                </Card>

            </section>
            <section id="meContacter"></section>
        </main>
    );
}