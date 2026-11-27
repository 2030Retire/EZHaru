import { ProductDetail } from '@/components/Site';
import { productBySlug } from '@/components/data';
export const metadata = { title: 'Voice' };
export default function Page(){ return <ProductDetail product={productBySlug.recorder}/>; }
