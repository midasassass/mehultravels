'use client';
import {Suspense,useEffect} from 'react';import {useSearchParams} from 'next/navigation';
function Reader({onChange}:{onChange:(params:URLSearchParams)=>void}){const params=useSearchParams();useEffect(()=>onChange(new URLSearchParams(params.toString())),[params,onChange]);return null}
export default function QuerySync({onChange}:{onChange:(params:URLSearchParams)=>void}){return <Suspense fallback={null}><Reader onChange={onChange}/></Suspense>}
