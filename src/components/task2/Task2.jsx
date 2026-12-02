import GoodsCard from './GoodsCard';
import './Task2.css';

const GOODS_LIST = [
  {
    id: 1,
    title: 'Lacmi',
    price: 75,
    image: 'https://omixcdn.com/img/catalog/shokolad-lacmi-molochniy-z-cilim-migdalem-vkf-90g-20sht-9848245-1.jpg',
  },
  {
    id: 2,
    title: 'Milka',
    price: 90,
    image: 'https://confitelia.com/4120-thickbox_default/milk-chocolate-bar-milka-100-g.jpg',
  },
  {
    id: 3,
    title: 'KitKat',
    price: 160,
    image: 'https://www.kitkat.co.uk/sites/default/files/styles/webp/public/2026-09/8445292049566_c1n1_enuk.png.webp?itok=PYJ33COk',
  },
  {
    id: 4,
    title: 'Milennium',
    price: 78,
    image: 'https://beautyflowers.com.ua/components/com_jshopping/files/img_products/full_4.png',
  },
  {
    id: 5,
    title: 'Ferrero Rocher',
    price: 220,
    image: 'https://png.pngtree.com/png-vector/20231129/ourmid/pngtree-ferrero-rocher-italy-png-image_10738896.png',
  },
  {
    id: 6,
    title: 'Світоч',
    price: 260,
    image: 'https://cdn.metro-group.com/ua/ua_pim_405160001001_01.png?w=400&h=400&mode=pad',
  },
];

function Task2() {
  return (
    <div className="task2-container">
      <h2 className="task2-title">Каталог товарів</h2>
      <div className="goods-flex">
        {GOODS_LIST.map((item) => (
          <GoodsCard
            key={item.id}
            image={item.image}
            title={item.title}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
}

export default Task2;
