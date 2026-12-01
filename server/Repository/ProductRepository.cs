using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using server.Data;
using server.Dto;
using server.Entities;
using server.Interface.Repository;

namespace server.Repository
{
    public class ProductRepository : GenericRepository<Product>, IProductRepository
    {
        private readonly DataContex contex;
        public ProductRepository(DataContex contex) : base(contex)
        {
        this.contex=contex;
        }

        public async Task<ProductPagination> GetAllIncludingChildEntities(CatalogSpec inData)
        {

        IQueryable<Product> productQuery=contex.products
        .Include(p=>p.Category)
        .Include(p=>p.Brand)
        .Include(p=>p.Thumbnail)
        .AsQueryable();

            if (!string.IsNullOrEmpty(inData.Search))
            {
                 productQuery= productQuery.Where(p=>p.Name.Contains(inData.Search));
            }

              if (inData.MinPrice.HasValue)
            {
                 productQuery= productQuery.Where(p=>p.OriginalPrice>=inData.MinPrice);
            }


              if (inData.InStock.HasValue)
            {
                if (inData.InStock == true)
                {
                    productQuery= productQuery.Where(p=>p.StackQuantity>0);

                }
                else
                {
                    productQuery= productQuery.Where(p=>p.StackQuantity==0);

                }
            }

              if (inData.CategoryIds !=null && inData.CategoryIds.Length>0)
            {
                 productQuery= productQuery.Where(p=>inData.CategoryIds.Contains(p.CategoryId));
            }
              if (inData.BrandIds !=null && inData.BrandIds.Length>0)
            {
                 productQuery= productQuery.Where(p=>inData.BrandIds.Contains(p.BrandId));
            }


            if(!string.IsNullOrEmpty(inData.Sort))
            {
                

                    switch (inData.Sort.ToLower())
                    {
                        case "price_htl":
                        productQuery=productQuery.OrderByDescending(p=>p.OriginalPrice);
                        break;
                        case "price_lth":
                        productQuery=productQuery.OrderBy(p=>p.OriginalPrice);
                        break;
                        case "featured":
                        productQuery=productQuery.OrderByDescending(p=>p.IsFeatured);
                        break;
                        case "rating":
                        productQuery=productQuery.OrderBy(p=>p.AverageRating);
                        break;
                        case "newest":
                        productQuery=productQuery.OrderByDescending(p=>p.CreateDate);
                        break;
                    }


            }


return new ProductPagination()
{
    PageIndex=inData.PageIndex,
    PageSize=inData.PageSize,
    Data=await productQuery
            .Skip((inData.PageIndex-1)* inData.PageSize)
            .Take(inData.PageSize)
            .ToListAsync(),
    Count=await contex.products.CountAsync(),
    MinPrice=await contex.products.MinAsync(p=>p.OriginalPrice),
    MaxPrice= await contex.products.MaxAsync(p=>p.OriginalPrice),
};

          /*  return await productQuery
            .Skip((inData.pageIndex-1)* inData.pageSize)
            .Take(inData.pageSize)
            .ToListAsync(); */
          /* return await contex.products
           .Include(p=>p.Brand)
           .Include(p=>p.Category)
           .Include(p=>p.Thumbnail)
           .ToListAsync();*/
        }
    }
}
