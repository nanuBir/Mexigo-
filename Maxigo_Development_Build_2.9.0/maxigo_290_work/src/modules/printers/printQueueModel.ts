export type QueueState='queued'|'sending'|'send-failed'|'sent-to-printer'|'cancelled'|'confirmed-complete'
export type PrintQueueJob={id:string;labelName:string;copies:number;profileId:string;profileName:string;protocol:string;payload:string;state:QueueState;retries:number;createdAt:string;updatedAt:string;completedAt:string|null;sentAt?:string|null;bytesSent?:number|null;lastSendMessage?:string}
export type QueueJobInput={labelName:string;copies:number;profileId:string;profileName:string;protocol:string;payload:string}
export function validateQueueInput(input:QueueJobInput,existingCount:number):string|null{
 if(!input.labelName.trim())return 'Job name is required.'
 if(!Number.isInteger(input.copies)||input.copies<1||input.copies>999)return 'Copies must be between 1 and 999.'
 if(input.payload.length>65536)return 'Payload is too large (maximum 64 KB). Use a separate file or smaller command.'
 if(existingCount>=1000)return 'Queue limit is 1,000 jobs. Remove old jobs before adding more.'
 return null
}
export function createQueueJob(input:QueueJobInput,now=new Date().toISOString(),id=crypto.randomUUID()):PrintQueueJob{
 return {...input,id,state:'queued',retries:0,createdAt:now,updatedAt:now,completedAt:null,sentAt:null,bytesSent:null}
}
export function markSending(job:PrintQueueJob,now=new Date().toISOString()):PrintQueueJob{return {...job,state:'sending',updatedAt:now,lastSendMessage:'Transmission in progress',completedAt:null}}
export function markSent(job:PrintQueueJob,bytesSent:number,now=new Date().toISOString()):PrintQueueJob{return {...job,state:'sent-to-printer',sentAt:now,bytesSent,updatedAt:now,lastSendMessage:`TCP accepted ${bytesSent} bytes. Physical printing is not confirmed.`}}
export function markSendFailed(job:PrintQueueJob,message:string,now=new Date().toISOString()):PrintQueueJob{return {...job,state:'send-failed',updatedAt:now,lastSendMessage:message,sentAt:null,bytesSent:null}}
export function requeueJob(job:PrintQueueJob,now=new Date().toISOString()):PrintQueueJob{return {...job,state:'queued',retries:job.retries+1,completedAt:null,sentAt:null,bytesSent:null,updatedAt:now,lastSendMessage:'Requeued locally; no transmission performed.'}}
export function cancelJob(job:PrintQueueJob,now=new Date().toISOString()):PrintQueueJob{return {...job,state:'cancelled',updatedAt:now}}
export function confirmJobComplete(job:PrintQueueJob,now=new Date().toISOString()):PrintQueueJob{return {...job,state:'confirmed-complete',completedAt:now,updatedAt:now}}
