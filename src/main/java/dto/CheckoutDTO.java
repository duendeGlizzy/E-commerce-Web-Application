package dto;


import lombok.Data;

import java.util.List;

@Data
public class CheckoutDTO {

    private int userId;
    private List<CheckoutItemDTO> items;
}
