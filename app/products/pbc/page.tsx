import { ProductDetail } from '@/components/Site';
import { productBySlug } from '@/components/data';
export const metadata = { title: 'PBC' };
export default function Page(){ return <ProductDetail product={productBySlug.pbc}/>; }
