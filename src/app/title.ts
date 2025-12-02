import { PrimaryImage } from "./primary-image";

export class Title {
  public id:string = "null";
  public type: string = "null";
  public primaryTitle : string = "null";
  public primaryImage:PrimaryImage = new PrimaryImage;
  public path:string ="";
  public genres:string[] =[];

  public plot:string="no plot found";
}

