import {PrismaClient} from '@prisma/client';
import {Client} from 'minio';
import Redis from 'ioredis';
import {jwtVerify,SignJWT} from 'jose';
import {cookies} from 'next/headers';
const g=globalThis as unknown as {db:PrismaClient,redis:Redis};
export const db=g.db??(g.db=new PrismaClient());
export const redis=g.redis??(g.redis=new Redis(process.env.REDIS_URL!,{lazyConnect:true,maxRetriesPerRequest:1}));
export const storage=new Client({endPoint:process.env.MINIO_HOST||'127.0.0.1',port:Number(process.env.MINIO_PORT||9000),useSSL:false,accessKey:process.env.MINIO_ACCESS_KEY!,secretKey:process.env.MINIO_SECRET_KEY!});
export const bucket=process.env.MINIO_BUCKET||'afterglow';
const secret=()=>new TextEncoder().encode(process.env.AUTH_SECRET!);
export async function user(){try{const token=(await cookies()).get('session')?.value;if(!token)return null;const {payload}=await jwtVerify(token,secret());return db.user.findUnique({where:{id:String(payload.sub)},select:{id:true,name:true}})}catch{return null}}
export async function login(id:string){const token=await new SignJWT({}).setProtectedHeader({alg:'HS256'}).setSubject(id).setExpirationTime('7d').sign(secret());(await cookies()).set('session',token,{httpOnly:true,sameSite:'lax',path:'/',maxAge:604800,secure:process.env.COOKIE_SECURE==='true'})}
